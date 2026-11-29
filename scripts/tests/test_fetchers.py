import pytest

import fetchers
import scraping

ES = ("El servicio recoge los datos de usuario para que la aplicación funcione y se mejore. " * 40)
EN = ("The service collects the information that you provide to us and uses it for the purposes of the terms. " * 30)


@pytest.fixture
def chain(monkeypatch):
    def install(**fns):
        monkeypatch.setattr(fetchers, "FETCHERS", fns)
    return install


def test_detect_language():
    assert scraping.detect_language(ES) == "es"
    assert scraping.detect_language(EN) == "en"
    assert scraping.detect_language("short text") is None
    assert scraping.detect_language("zxq " * 200) is None


def test_first_valid_right_language_wins(chain):
    calls = []
    chain(a=lambda u, l: calls.append("a") or ES, b=lambda u, l: calls.append("b") or ES)
    r = fetchers.fetch_source_text("https://r.jina.ai/https://x.com/t", "es", ["a", "b"])
    assert (r.fetcher, r.language_ok, r.detected_language) == ("a", True, "es")
    assert calls == ["a"]


def test_fallback_on_invalid_and_error(chain):
    def boom(u, l):
        raise scraping.FetchError("HTTP 403")
    chain(a=boom, b=lambda u, l: "tiny", c=lambda u, l: ES)
    assert fetchers.fetch_source_text("https://x.com", "es", ["a", "b", "c"]).fetcher == "c"


def test_language_preference_over_earlier_wrong_language(chain):
    chain(a=lambda u, l: EN, b=lambda u, l: ES)
    r = fetchers.fetch_source_text("https://x.com", "es", ["a", "b"])
    assert r.fetcher == "b" and r.language_ok


def test_wrong_language_only_returns_the_preferred_fetcher_with_flag(chain):
    # Not the longest: which fetcher is longest varies between runs and would make the stored text flap.
    chain(a=lambda u, l: EN, b=lambda u, l: EN + EN)
    r = fetchers.fetch_source_text("https://x.com", "es", ["a", "b"])
    assert r.fetcher == "a" and not r.language_ok and r.detected_language == "en"


def test_all_fail_lists_each_failure(chain):
    def boom(u, l):
        raise scraping.FetchError("HTTP 500")
    chain(a=boom, b=lambda u, l: "tiny")
    with pytest.raises(scraping.FetchError) as e:
        fetchers.fetch_source_text("https://x.com", "es", ["a", "b"])
    assert "a: " in str(e.value) and "b: " in str(e.value)


def test_missing_dependency_is_skipped(chain):
    def missing(u, l):
        raise fetchers.FetcherUnavailable("playwright not installed")
    chain(a=missing, b=lambda u, l: ES)
    assert fetchers.fetch_source_text("https://x.com", "es", ["a", "b"]).fetcher == "b"
    with pytest.raises(scraping.FetchError, match="skipped"):
        fetchers.fetch_source_text("https://x.com", "es", ["a"])


def test_chain_for_override():
    cfg = {"sourceFetchers": {"https://x.com/p": ["playwright", "jina"]}}
    assert fetchers.chain_for(cfg, "https://r.jina.ai/https://x.com/p") == ["playwright", "jina", "firecrawl"]
    assert fetchers.chain_for(cfg, "https://r.jina.ai/https://x.com/other") is None
    assert fetchers.chain_for({}, "https://x.com/p") is None


class _Resp:
    def __init__(self, status=200, body=None): self.status_code, self._body = status, body or {}
    def json(self): return self._body


def test_firecrawl_is_skipped_without_a_key(monkeypatch):
    monkeypatch.delenv("FIRECRAWL_API_KEY", raising=False)
    with pytest.raises(fetchers.FetcherUnavailable):
        fetchers._fetch_firecrawl("https://x.com/t", "en")


def test_firecrawl_returns_the_markdown_and_sends_the_real_url(monkeypatch):
    monkeypatch.setenv("FIRECRAWL_API_KEY", "k")
    sent = {}

    def post(url, headers, json, timeout):
        sent.update(url=url, auth=headers["Authorization"], body=json)
        return _Resp(200, {"success": True, "data": {"markdown": EN}})

    monkeypatch.setattr(fetchers.requests, "post", post)
    assert fetchers._fetch_firecrawl("https://r.jina.ai/https://x.com/t", "en") == EN
    assert sent["auth"] == "Bearer k" and sent["body"]["url"] == "https://x.com/t"


@pytest.mark.parametrize("resp", [_Resp(402), _Resp(200, {"success": False}), _Resp(200, {"success": True, "data": {}})])
def test_firecrawl_errors_become_fetch_errors(monkeypatch, resp):
    monkeypatch.setenv("FIRECRAWL_API_KEY", "k")
    monkeypatch.setattr(fetchers.requests, "post", lambda *a, **k: resp)
    with pytest.raises(scraping.FetchError):
        fetchers._fetch_firecrawl("https://x.com/t", "en")


def _jina_calls(monkeypatch, anonymous_ok):
    calls = []

    def fake(url, session=None, sleep=None, use_key=True, attempts=4):
        calls.append(use_key)
        if not use_key and not anonymous_ok:
            raise scraping.FetchError("HTTP 401")
        return EN

    monkeypatch.setattr(fetchers.scraping, "fetch_source", fake)
    monkeypatch.setattr("time.sleep", lambda s: None)
    return calls


def test_jina_tries_the_free_anonymous_tier_before_spending_tokens(monkeypatch):
    monkeypatch.setenv("JINA_API_KEY", "k")
    calls = _jina_calls(monkeypatch, anonymous_ok=True)
    assert fetchers._fetch_jina("https://x.com/t", "en") == EN
    assert calls == [False]


def test_jina_falls_back_to_the_key_when_the_anonymous_tier_refuses(monkeypatch):
    monkeypatch.setenv("JINA_API_KEY", "k")
    calls = _jina_calls(monkeypatch, anonymous_ok=False)
    assert fetchers._fetch_jina("https://x.com/t", "en") == EN
    assert calls == [False, True]


def test_jina_without_a_key_stays_anonymous(monkeypatch):
    monkeypatch.delenv("JINA_API_KEY", raising=False)
    calls = _jina_calls(monkeypatch, anonymous_ok=True)
    fetchers._fetch_jina("https://x.com/t", "en")
    assert calls == [True]  # the default call; _headers adds no key when none is set

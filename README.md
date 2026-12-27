# Chatbot Widget Vanilla JS: Embeddable Chat Bubble

A framework free chat widget sketch: floating button, chat window, typing indicator and session history, backed by a small Express proxy that holds the model key.

Write-up with honest limits: https://muhammadrauf.com/chatbot-widget-vanilla-js-embeddable-chatbot/

## Honest scope

- The widget script does not parse. An escaped template literal in the message renderer is a syntax error, so the whole file fails, no bubble is injected, and embedding it shows nothing. Remove those backslashes first. Server and test files parse, and the existing test passes but only prints that the test file was created.
- Stylesheet and chat endpoint addresses are hardcoded to localhost port 3000. Embedded on a real site, the visitor browser looks for the server on the visitor own machine, and secure pages block the plain http requests as mixed content. There is no script tag configuration or deriving the backend address from the script source.
- CORS origin is a wildcard, contrary to the product plan strict allowlist. Any website can call the endpoint, and there is no authentication, rate limit, quota, timeout or cost ceiling. The key is hidden on the server, but strangers can still spend it through the open endpoint.
- The server trusts the messages array. Only array shape is checked, then caller messages are spread after the system prompt, so system role injection, fabricated history, empty arrays and enormous histories all pass. Roles, content types, count and total length are unvalidated, output is uncapped, model is older and hardcoded at default temperature.
- The assistant is generic. One system sentence, no shop knowledge, products, policies, hours or site content, no ignorance rule, human handoff, lead capture, transcript email or analytics. Online status is painted text, not a health check. Branding, greeting, colour, position and language are fixed.
- History lives in session storage, same tab only, plain text on the host domain, readable by host scripts, with no privacy notice, consent step or clear button. Corrupt saved data crashes startup. Full history is resent and rebilled every turn with no cap or summary, and a failed message stays saved while the apology does not.
- Interface manners are unfinished: unlabelled buttons, no dialog role, unannounced messages, no Escape close or focus return, send not disabled so parallel replies race, no streaming cancel or timeout, duplicate embed creates duplicate identifiers, generic class names can collide with host styles, named font never loaded. Credit: scoped stylesheet, mobile breakpoint, safe text rendering, typing indicator, server held key, generic errors.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Chatbot-Widget-Vanilla-JS.git
cd Chatbot-Widget-Vanilla-JS
npm install
# Create a .env file with OPENAI_API_KEY, then:
npm start
```

## Usage

First remove the escaped template literal backslashes in the widget script or nothing will render. Then point the stylesheet and endpoint addresses at your hosted backend, restrict CORS to your own domain, and only then embed the script tag on your site. Give the assistant your real policies and a human handoff route before letting customers use it.

## Testing

Syntax checks were run on all three JavaScript files on 28 December 2026: server and test files passed, widget script failed on an escaped template literal. The existing test was run and passed, but it only prints that the test file was created. No server, browser, host website or model was run. This README is based on a static trace of the committed source.

## Build order

1. Remove escaped backslashes, add syntax and smoke tests.
2. Derive backend address from script source.
3. Strict origin allowlist, rate limit, quota.
4. Validate roles, count and total length.
5. Shop knowledge, ignorance rule, human handoff.
6. Privacy notice, clear button, history cap.
7. Disable send while waiting, add timeout.
8. Accessible labels, dialog role, Escape close.
9. Duplicate embed guard, style isolation.
10. Versioned assets, honest online status.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Treat every caller message as hostile until validated.

## License

MIT, see [LICENSE](LICENSE).

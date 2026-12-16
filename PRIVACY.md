# Privacy and data collection

Last updated 16 December 2026

## Who receives the data

Gracia Labs ("Gracia", "we") receives playback reports from the Gracia Web SDK.
This notice covers those reports. The website can also collect its own data through
the optional `eventLogger` callbacks. For example, a website can log the name of
a local file. The website controls that data.

## When the SDK sends reports

`GraciaApp.open` reports playback of Gracia streams and videos from HTTP or HTTPS URLs.
The React player, the React hooks and `mountGraciaPlayer` use this method. The first report
goes out when playback starts. Local files and static scenes do not produce playback reports.
The SDK can retry reports for earlier videos when a new `GraciaApp` starts.

The SDK sends stream reports to the content API. If the website uses a proxy for this API,
the proxy also receives the reports. For direct video files, the SDK sends reports to
`https://market.gracia.ai/api/v1/streaming/playback`.

## What the SDK collects

| Data | What the report contains |
| --- | --- |
| Viewer ID | A random ID for the browser on the player origin, if browser storage is available. The SDK does not derive it from a person, account or device. |
| View ID | A random ID for one player view. It stays the same across scene changes. The view ends when the player closes or the app calls `close()` or `dispose()`. |
| Video | The duration and either the stream ID and Gracia view token or the direct file URL. The token identifies the website's Gracia account. |
| Page | The origin and path of the top-level page, if available. If the browser denies access to that page, the SDK uses the document referrer. This can give only the origin or no URL. |
| Playback | The events below, with their sequence numbers, time since the view began, position in the video, playback speed and mode (2D, VR or AR). A seek also includes the previous position. |
| Software | The SDK version and whether the browser indicates that automation software controls it. |

The SDK removes credentials, query strings and fragments from file and page URLs.
The report request omits cookies and the HTTP `Referer` header. The page URL is a field
in the report itself.

The SDK records when playback starts, resumes, pauses, waits for data or reaches the end.
It records seeks and mode changes. It also records when the page becomes hidden,
when the player unloads an active video and when the player closes.

The SDK records a signal after each minute of active playback at any speed.
It excludes time while the player is paused, the page is hidden or the player waits
for data.

## Browser storage

The SDK uses `localStorage` on the origin that runs the player.

| Key | Contents and lifetime |
| --- | --- |
| `gr-viewer` | The viewer ID. It stays until the browser or the viewer clears it. |
| `gr-outbox` | The destination, time and full body of each pending report. This includes the view ID and, for streams, the view token. |

The SDK saves a report before it sends the request. It removes the report after success
or a permanent failure. A new player retries reports after network errors, server errors,
request timeouts or rate limits.

The SDK stops retries after seven days. It removes expired reports the next time it
reads the queue. If the queue exceeds 200 KiB, the SDK removes the oldest reports first.

If the browser blocks storage, the SDK can still send reports without a viewer ID.
It cannot save them for a retry.

## What Gracia receives from the connection

The browser can send its User-Agent in the request headers. Gracia uses the source IP
address to limit the rate of requests and to compute a hash. The secret key for the hash
changes each day. Gracia does not store the original IP address.

## What the SDK does not collect

The SDK does not request names, email addresses, personal account or subscriber IDs,
payment details, precise location, device fingerprints, or advertising or device IDs
for playback reports. It does not create an ID that follows a viewer across websites
or applications. The website controls the paths that appear in reports.

## Why we collect it

We count playback sessions for billing, prevent fraud and abuse, protect the player
and measure its reliability. We also produce aggregate usage statistics.

We do not sell this data, use it for ads or profiles, or share it with advertising
or third-party analytics services. Service providers that host our systems act on
our behalf under written confidentiality and data protection terms.

## Retention and reporting

We delete the User-Agent and the IP address hash after 30 days. Within one year, we
delete raw playback events or combine them into statistics from which we cannot
recover individual events. Partners receive only aggregate figures.

Gracia can disable collection for a partner account. In that case, Gracia discards
the reports. The player can still send requests on each page load. After the service
returns HTTP 410 for a view token, the SDK stops reports for that token at that
endpoint for the rest of the page session. The viewer ID stays in browser storage.

## No re-identification

We do not attempt to identify individuals from this data. We require our service
providers to follow the same rule.

## Integrators

Keep personal data out of SDK inputs, page paths and file paths. Do not supply user IDs,
email addresses or authentication tokens for viewers. Use only a Gracia view token
for a stream. See [LICENSE, Part A, Section 9](LICENSE).

You are responsible for your privacy notices, consent and age verification. Describe
your use of this player in your privacy notice.

## Contact

[support@gracia.ai](mailto:support@gracia.ai)

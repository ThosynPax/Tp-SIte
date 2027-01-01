import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PodcastSection, { parsePodcastRss } from './PodcastSection';

const SAMPLE_RSS = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
  <channel>
    <title>The Product Lab Conversations</title>
    <itunes:image href="https://example.com/channel.jpg" />
    <item>
      <title>Trailer: Welcome</title>
      <pubDate>Sun, 07 Dec 2026 10:00:00 GMT</pubDate>
      <enclosure url="https://example.com/trailer.mp3" type="audio/mpeg" />
      <itunes:duration>90</itunes:duration>
      <itunes:episodeType>trailer</itunes:episodeType>
      <itunes:image href="https://example.com/channel.jpg" />
    </item>
    <item>
      <title>The Skills Gap - EP 55</title>
      <pubDate>Sat, 06 Dec 2026 10:00:00 GMT</pubDate>
      <enclosure url="https://example.com/ep55.mp3" type="audio/mpeg" />
      <itunes:duration>00:35:00</itunes:duration>
      <itunes:episode>55</itunes:episode>
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:image href="https://example.com/channel.jpg" />
    </item>
    <item>
      <title>What I'd Tell Anyone Starting in Tech Today - EP 54</title>
      <pubDate>Sat, 29 Nov 2026 10:00:00 GMT</pubDate>
      <enclosure url="https://example.com/ep54.mp3" type="audio/mpeg" />
      <itunes:duration>1440</itunes:duration>
      <itunes:episode>54</itunes:episode>
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:image href="https://example.com/channel.jpg" />
    </item>
    <item>
      <title>Why I Choose My City Based on Vibe and Burn Rate -EP 50</title>
      <pubDate>Sun, 01 Nov 2026 10:00:00 GMT</pubDate>
      <enclosure url="https://example.com/ep50.mp3" type="audio/mpeg" />
      <itunes:duration>00:24:00</itunes:duration>
      <itunes:episode>50</itunes:episode>
      <itunes:episodeType>bonus</itunes:episodeType>
      <itunes:image href="https://example.com/custom50.jpg" />
    </item>
    <item>
      <title>How to Protect Your Business Money From Local Currency Devaluation EP 49</title>
      <pubDate>Sun, 18 Oct 2026 10:00:00 GMT</pubDate>
      <enclosure url="https://example.com/ep49.mp3" type="audio/mpeg" />
      <itunes:duration>00:26:00</itunes:duration>
      <itunes:episode>49</itunes:episode>
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:image href="https://example.com/channel.jpg" />
    </item>
  </channel>
</rss>`;

describe('PodcastSection', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    window.HTMLMediaElement.prototype.play = jest.fn(() => Promise.resolve());
    window.HTMLMediaElement.prototype.pause = jest.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test('parses RSS feed, skips trailers, cleans titles, and detects custom art', () => {
    const episodes = parsePodcastRss(SAMPLE_RSS);
    expect(episodes).toHaveLength(4);
    expect(episodes[0].title).toBe('The Skills Gap');
    expect(episodes[0].episodeNumber).toBe('55');
    expect(episodes[0].durationLabel).toBe('35 min');
    expect(episodes[0].customCover).toBe('');

    expect(episodes[1].title).toBe("What I'd Tell Anyone Starting in Tech Today");
    expect(episodes[1].durationLabel).toBe('24 min');

    expect(episodes[2].title).toBe('Why I Choose My City Based on Vibe and Burn Rate');
    expect(episodes[2].customCover).toBe('https://example.com/custom50.jpg');

    expect(episodes[3].title).toBe('How to Protect Your Business Money From Local Currency Devaluation');
  });

  test('renders latest episode, past episodes, and switches episode on card click', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        text: () => Promise.resolve(SAMPLE_RSS),
      })
    );

    render(
      <MemoryRouter>
        <PodcastSection />
      </MemoryRouter>
    );

    expect(screen.getByText('The Product Lab')).toBeInTheDocument();
    expect(screen.getByText('Conversations')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'The Skills Gap' })).toBeInTheDocument();
    });

    expect(screen.getByText(/Latest episode · EP 55/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /All releases/i })).toHaveAttribute('href', '/lab');

    const ep50Btn = screen.getByRole('button', {
      name: /Play Why I Choose My City Based on Vibe and Burn Rate/i,
    });
    fireEvent.click(ep50Btn);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 3,
          name: 'Why I Choose My City Based on Vibe and Burn Rate',
        })
      ).toBeInTheDocument();
    });
  });

  test('shows Spotify fallback link when RSS fetch fails', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));

    render(
      <MemoryRouter>
        <PodcastSection />
      </MemoryRouter>
    );

    const spotifyLink = await screen.findByRole('link', { name: 'Listen on Spotify' });
    expect(spotifyLink).toHaveAttribute(
      'href',
      'https://open.spotify.com/show/6fCxwjIOauwOpBrmlgqODB'
    );
  });
});

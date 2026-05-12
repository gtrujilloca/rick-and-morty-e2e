import { render, screen } from "@testing-library/angular";
import { inputBinding } from '@angular/core';
import { EpisodeCard } from "./episode-card";
import { generateEpisodeMock } from "@/domain/mocks/episode.mock";

describe('EpisodeCardComponent', () => {

  test('should render episode and seson', async () => {
    const episodeMock = generateEpisodeMock();
    const { fixture } =await render(EpisodeCard, {
      bindings: [inputBinding('episode', () => episodeMock)],
    });

    const component = fixture.componentInstance;
    const seasonTxt = `S${component.season()}`
    const episodeTxt = `EP${component.episodeNumber()}`

    expect(screen.getByText(new RegExp(seasonTxt, 'i'))).toBeTruthy();
    expect(screen.getByText(new RegExp(episodeTxt, 'i'))).toBeTruthy();
  })

  test('should render episode name, air date and characters count', async () => {
    const episodeMock = generateEpisodeMock();
    await render(EpisodeCard, {
      bindings: [inputBinding('episode', () => episodeMock)],
    });

    expect(screen.getByRole('heading', { name: episodeMock.name })).toBeInTheDocument();
    expect(screen.getByRole('paragraph', { name: episodeMock.airDate })).toBeInTheDocument();
    expect(screen.getByRole('paragraph', { name: `${episodeMock.characters.length} characters` })).toBeInTheDocument();
  })
});

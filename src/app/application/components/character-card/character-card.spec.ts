import { render, screen } from '@testing-library/angular';
import { CharacterCard } from './character-card';
import { inputBinding } from '@angular/core';
import { generateCharacterMock } from '@/domain/mocks/character.mock';

describe('CharacterCardComponent', () => {
  test('should render character img', async () => {
    const mockCharacter = generateCharacterMock();

    await render(CharacterCard, {
      bindings: [inputBinding('character', () => mockCharacter)],
    });

    const img = await screen.findByRole('img');

    expect(img).toHaveAttribute('src', mockCharacter.imageUrl);
    expect(screen.getByText(mockCharacter.name)).toBeInTheDocument();
  });
});

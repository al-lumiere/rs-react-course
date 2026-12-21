import type { Character } from '../../api/characters';
import CharacterRow from '../CharacterRow/CharacterRow';
import styles from './CharacterList.module.css';

type CharacterListProps = {
  characters: Character[];
  selectedId?: Character['id'];
};

export function CharacterList({ characters, selectedId }: CharacterListProps) {
  return (
    <ul className={styles.characterList} aria-label="Список персонажей">
      {characters.map((character) => (
        <CharacterRow
          key={character.id}
          character={character}
          selected={character.id === selectedId}
        />
      ))}
    </ul>
  );
}

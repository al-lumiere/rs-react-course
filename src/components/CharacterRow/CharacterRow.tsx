import { Link } from '@tanstack/react-router';
import type { Character } from '../../api/characters';
import styles from './CharacterRow.module.css';

type CharacterRowProps = {
  character: Character;
  selected: boolean;
};

export default function CharacterRow({ character, selected }: CharacterRowProps) {
  return (
    <li className={styles.characterRow} aria-current={selected ? 'true' : undefined}>
      <Link
        className={styles.characterRowLink}
        to="/characters/$characterId"
        params={{ characterId: String(character.id) }}
        search={(previous) => previous}
      >
        <img className={styles.characterRowAvatar} alt="" src={character.image} />
        <span>{character.name}</span>
      </Link>
    </li>
  );
}

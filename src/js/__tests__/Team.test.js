import Team from '../Team';

describe('Team', () => {
  test('add adds character to team', () => {
    const team = new Team();
    const character = { name: 'Hero' };

    team.add(character);

    expect(team.members.has(character)).toBe(true);
  });

  test('add throws error on duplicate character', () => {
    const team = new Team();
    const character = { name: 'Hero' };

    team.add(character);

    expect(() => team.add(character)).toThrow();
  });

  test('addAll adds multiple characters without duplication', () => {
    const team = new Team();
    const char1 = { name: 'Hero1' };
    const char2 = { name: 'Hero2' };

    team.addAll(char1, char2, char1);

    expect(team.members.size).toBe(2);
  });

  test('toArray returns array from Set', () => {
    const team = new Team();
    const char1 = { name: 'Hero1' };
    const char2 = { name: 'Hero2' };

    team.addAll(char1, char2);

    const result = team.toArray();

    expect(result).toEqual([char1, char2]);
  });
});

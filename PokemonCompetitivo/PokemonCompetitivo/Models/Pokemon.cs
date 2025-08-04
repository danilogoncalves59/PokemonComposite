namespace PokemonCompetitivo.Models
{
    public class Pokemon : PokemonComponent
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public override string Name { get; }
        public override string Type { get; }
        public override string Iten { get; }
        public override List<string> Moves { get; }

        public Pokemon(string name, string type, string iten, List<string> moves)
        {
            Name = name;
            Type = type;
            Iten = iten;
            Moves = moves;
        }
    }
}

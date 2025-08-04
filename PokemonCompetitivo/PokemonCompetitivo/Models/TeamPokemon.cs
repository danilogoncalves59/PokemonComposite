namespace PokemonCompetitivo.Models
{
    public class TeamPokemon : PokemonComponent
    {
        public override string Name { get; }
        public override string Type { get; } = "ALL";
        public override string Iten { get; } = "-";
        public override List<string> Moves { get; } = new();

        private readonly List<PokemonComponent> _children = new();

        // Propriedade pública para serialização JSON
        public List<PokemonComponent> Children => _children;

        public TeamPokemon(string name)
        {
            Name = name;
        }

        public override void Add(PokemonComponent component)
        {
            _children.Add(component);
        }

        public override void Remove(Guid id)
        {
            _children.RemoveAll(c => c.Id == id);
        }

        public override List<PokemonComponent> GetChildren() => _children;
    }
}

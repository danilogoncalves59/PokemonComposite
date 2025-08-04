namespace PokemonCompetitivo.Models
{
    public abstract class PokemonComponent
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public abstract string Name { get; }
        public abstract string Type { get; }
        public abstract string Iten { get; }
        public abstract List<string> Moves { get; }

        public virtual void Add(PokemonComponent component)
        {
            throw new NotImplementedException();
        }

        public virtual void Remove(Guid id)
        {
            throw new NotImplementedException();
        }

        public virtual List<PokemonComponent> GetChildren()
        {
            return new();
        }
    }
}

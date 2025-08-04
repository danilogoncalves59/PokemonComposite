using Microsoft.AspNetCore.Mvc;
using PokemonCompetitivo.Models;

namespace PokemonCompetitivo.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TeamController : ControllerBase
    {
        private static List<TeamPokemon> teams = new();

        [HttpGet]
        public IActionResult GetAllTeams()
        {
            return Ok(teams);
        }

        [HttpPost("create")]
        public IActionResult CreateTeam([FromBody] string name)
        {
            var team = new TeamPokemon(name);
            teams.Add(team);
            return Ok(team);
        }

        [HttpPost("addPokemon/{teamId}")]
        public IActionResult AddPokemon(Guid teamId, [FromBody] Pokemon pokemon)
        {
            var team = teams.FirstOrDefault(t => t.Id == teamId) ?? FindSubTeam(teamId);
            if (team == null) return NotFound("Time não encontrado");

            team.Add(pokemon);
            return Ok(pokemon);
        }

        [HttpPost("addSubTeam/{parentId}")]
        public IActionResult AddSubTeam(Guid parentId, [FromBody] string name)
        {
            var parent = teams.FirstOrDefault(t => t.Id == parentId) ?? FindSubTeam(parentId);
            if (parent == null) return NotFound("Time pai não encontrado");

            var subTeam = new TeamPokemon(name);
            parent.Add(subTeam);
            return Ok(subTeam);
        }

        private TeamPokemon? FindSubTeam(Guid teamId)
        {
            foreach (var t in teams)
            {
                var found = FindRecursive(t, teamId);
                if (found != null) return found;
            }
            return null;
        }

        private TeamPokemon? FindRecursive(TeamPokemon current, Guid teamId)
        {
            if (current.Id == teamId) return current;

            foreach (var child in current.GetChildren())
            {
                if (child is TeamPokemon subTeam)
                {
                    var found = FindRecursive(subTeam, teamId);
                    if (found != null) return found;
                }
            }
            return null;
        }
    }
}

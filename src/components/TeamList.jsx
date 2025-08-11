import React from 'react'
import "./TeamList.css";

function TeamList( {teams} ) {
  return (
    <section>
  <h1>Team List Section</h1>
  <div className="container">
    {teams.map(team => (
      <div className="team-container" key={team.id}>
        <div className="main-team">
          <div className="box-container">
            {team.name} Team ({team.id})
          </div>
        </div>
        <div className="sub-team-wrapper">
          {team.children.map(t => (
            <div className="sub-team-container" key={t.id}>
              <div className="box-container">
                {t.name} Team ({t.id})
              </div>
            </div>
          ))}
        </div>

      </div>
    ))}
  </div>
</section>
  )
}

export default TeamList
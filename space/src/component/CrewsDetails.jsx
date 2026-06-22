export function CrewDetails({ id ,role ,name ,bio }){
  return(
    <>
      <div className="crew-panel" id={`cpanel-${id}`}>
              <p className="crew-role">{role}</p>
              <h3 className="crew-name">{name}</h3>
              <p className="crew-bio">{bio}</p>
            </div>
    </>
  )
}
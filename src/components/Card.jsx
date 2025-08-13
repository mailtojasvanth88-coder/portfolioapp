



function Card(props) {
  return (
    <div className="card">
      <img src={props.image} alt="Card Image" />
      <div className="card-content">
        
        <p>{props.title}</p>
      
      </div>
    </div>
  );
}

export default Card;

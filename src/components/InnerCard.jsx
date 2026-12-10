export default function InnerCard(props){
    return(
        <>
        <div class="manage-card users-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="#D9A441" stroke-width="1.8">
                {props.icon}
            </svg>
            <h3>props{props.title}</h3>
            <p>{props.description}</p>
        </div>
        </>
    )
}


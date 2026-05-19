const Message = () => {

    const handleClicked = () => {
        alert("You clicked it.");
    }
    return <>
        <h3>This is Message Components</h3>
        <button onClick={handleClicked}>Click Me</button>
    </>
}

export default Message;

function showVideo(id, board) {
    fetch("data.json")
    .then(res => res.json())
    .then(data => {
        document.getElementById(id).src = data[board];
    });
}

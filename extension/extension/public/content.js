
console.log("CONTENT SCRIPT LOADED");
chrome.runtime.onMessage.addListener((message)=>{
    if(message.type === "Show_expl"){
        showPopup(message.data);
    }
});

function showPopup(text){
    const oldPopup= document.getElementById("eli5-popup");

    if(oldPopup){
        oldPopup.remove();
    }

    const popup = document.createElement("div");

    popup.id= "eli5-popup";

    popup.innerHTML = `
        <div class="eli5-header">
             Explain like 5
            <button id="eli5-close">✖</button>
        </div>

        <div class="eli5-content">
            ${text}
        </div>
    `;
    document.body.appendChild(popup);

    document.getElementById("eli5-close")
            .addEventListener("click",()=>{
                popup.remove();
            })
}
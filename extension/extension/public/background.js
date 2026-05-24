chrome.runtime.onInstalled.addListener(()=>{
    chrome.contextMenus.create({
        id: "explain5",
        title: "Explain like 5",
        contexts: ["selection"]
    });
});

chrome.contextMenus.onClicked.addListener(async(info,tab)=>{
    const selectedText= info.selectionText;

    if(!selectedText)return;

    try{
        const response= await fetch("http://127.0.0.1:8000/simplify",{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text: selectedText
            })
        });

        const data= await response.json();
        console.log("SENDING MESSAGE");

        chrome.tabs.sendMessage(tab.id,{
            type:"Show_expl",
            data: data.response
        });
    }catch(e){
        console.error(e);

        chrome.tabs.sendMessage(tab.id,{
            type: "Show_expl",
            data: "Error connecting to backend."
        });
    }
});
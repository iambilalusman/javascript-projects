const checkAnagram = () => {
    const word1 = document.getElementById(`word1`).value.toLowerCase().replace(`/\s/g`, ``);
    const word2 = document.getElementById(`word2`).value.toLowerCase().replace(`/\s/g`, ``);
    const result = document.querySelector("#result p");

    if (!word1 || !word2) {
        result.textContent = "⚠️ Please enter both words";
        result.className = "";
        return;
    }

    const sorted1 = word1.split('').sort().join();
    const sorted2 = word2.split('').sort().join();
    const isAnagrams = sorted1 === sorted2;

    result.textContent = isAnagrams
        ? `✅ "${word1}" and "${word2}" are ANAGRAMS!`
        : `❌ "${word1}" and "${word2}" are NOT anagrams`;

    result.className = isAnagrams ? "true" : "false"
}

document.querySelectorAll("input").forEach(input => {
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") checkAnagram();
    })
})







// https://chatgpt.com/c/698b7c30-d990-8322-84ea-e69d8c95f604

// https://www.youtube.com/watch?v=FZ-RyUQCjUY&list=PLu0W_9lII9ahR1blWXxgSlL4y9iQBnLpR&index=41

// https://chatgpt.com/c/6992093a-09b0-8321-a66e-8dffc8b1bd13

// https://chatgpt.com/g/g-696a081e627c819194406b01a25b2f71-object-talk-hindi/c/69960e68-e8f4-8321-a72c-b5c2fbeaa572

// https://chatgpt.com/g/g-696a081e627c819194406b01a25b2f71-object-talk-hindi/c/69980e0c-8820-8324-93fb-87fed240d6dc

// https://grok.com/imagine/favorites

// https://123movienow.cc/spa/videoPlayPage/movies/thor-the-dark-world-hindi-oASolVTtNsa?id=8782836050524782936&type=/movie/detail&detailSe=&detailEp=&lang=en

// https://chatgpt.com/c/699840b4-ecc0-83a7-96d8-28c6ba14add1


// Hulk भाई Hulk भाई जल्दी चलो। धरती पे
// एलियंस आ गए हैं। हमला कर रहे हैं।
// क्या?
// हul्कू जल्दी जा और उन एलियंस को भगा कर
// आ।
// ठीक है मां। मेरे लिए अल्लाह से दुआ करना।
// अरे ये क्या चीज है? अरे बचाओ बचाओ।
// भागो जल्दी भागो। कितना भागोगे? अब पृथ्वी
// को कब्जा करेंगे। अबे ये बैंगन। तू करेगा
// हमारी पृथ्वी पर कब्जा? पहले तू खुद को
// बचा कर दिखा।
// दोस्तों लाइक सब्सक्राइब करके मुझे हिम्मत
// देकर आप लोग ये दुनिया बचा लो।
// ये ले बैंगन।
// आजा तुझे पृथ्वी नहीं चाहिए क्या?
// Hulk ने एलियंस को भगा दिया।
// सब लोग सब्सक्राइब करो। )  roman urdu m kro
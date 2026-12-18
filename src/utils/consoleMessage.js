const showConsoleMessage = () => {
    console.log(
        `%c
  _______  _______  __   __  __   __  _______  __    _        _______  ______    _______ 
|       ||       ||  | |  ||  |_|  ||   _   ||  |  | |      |       ||    _ |  |       |
|    _  ||    ___||  |_|  ||       ||  |_|  ||   |_| |      |    _  ||   | ||  |   _   |
|   |_| ||   |___ |       ||       ||       ||       |      |   |_| ||   |_||_ |  | |  |
|    ___||    ___||_     _||       ||       ||  _    | ___  |    ___||    __  ||  |_|  |
|   |    |   |___   |   |  | ||_|| ||   _   || | |   ||   | |   |    |   |  | ||       |
|___|    |_______|  |___|  |_|   |_||__| |__||_|  |__||___| |___|    |___|  |_||_______|
    `,
        "color: #E9D5A1; font-weight: bold;"
    );

    console.log(
        "%cWelcome to Peyman.Pro",
        "font-size: 18px; font-weight: bold; color: #E9D5A1;"
    );

    console.log(
        "%cFull-Stack Developer with 15+ years of experience in software engineering, fintech, and distributed systems.",
        "font-size: 12px; color: #999;"
    );

    console.log(
        "%cLinkedIn: https://www.linkedin.com/in/xaamt/",
        "color: #0A66C2; font-weight: bold;"
    );
};

export default showConsoleMessage;
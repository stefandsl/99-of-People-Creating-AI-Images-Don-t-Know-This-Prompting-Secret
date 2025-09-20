#!/bin/bash

# Open the presentation in the default browser
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open index.html
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    xdg-open index.html
elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]]; then
    # Windows
    start index.html
else
    echo "Please open index.html in your web browser"
fi

echo "Presentation opened!"
echo "Use arrow keys to navigate, press '?' for help"
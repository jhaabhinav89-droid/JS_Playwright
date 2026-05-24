#!/bin/bash

# Playwright BDD Test Runner - Easy Options Menu (Bash/Linux/Mac)

show_menu() {
    clear
    echo "========================================"
    echo "  Playwright BDD Test Runner"
    echo "========================================"
    echo ""
    echo "Choose a test option:"
    echo ""
    echo "1. Run ALL tests (headless)"
    echo "2. Run ALL tests (headed - with browser)"
    echo "3. Run ALL tests (debug mode)"
    echo ""
    echo "4. Run API tests only"
    echo "5. Run Generic UI tests"
    echo "6. Run Login tests"
    echo "7. Run E-Commerce Journey"
    echo ""
    echo "8. Run specific feature file"
    echo "9. Run with specific browser (chromium/firefox/webkit)"
    echo ""
    echo "10. Install Playwright browsers"
    echo "11. View test results"
    echo ""
    echo "0. Exit"
    echo ""
}

run_test() {
    local feature=$1
    local mode=$2
    local browser=${3:-chromium}
    
    case $mode in
        headed)
            export HEADED=true
            export PWDEBUG=0
            ;;
        debug)
            export HEADED=true
            export PWDEBUG=1
            ;;
        *)
            export HEADED=false
            export PWDEBUG=0
            ;;
    esac
    
    export BROWSER=$browser
    
    echo "Running: npm test -- $feature"
    echo "Mode: $mode | Browser: $browser"
    echo ""
    
    if [ -z "$feature" ]; then
        npm test
    else
        npm test -- "$feature"
    fi
}

while true; do
    show_menu
    read -p "Enter your choice (0-11): " choice
    
    case $choice in
        1)
            run_test "" "headless"
            ;;
        2)
            run_test "" "headed"
            ;;
        3)
            run_test "" "debug"
            ;;
        4)
            run_test "features/api-testing.feature" "headed"
            ;;
        5)
            run_test "features/generic-examples.feature" "headed"
            ;;
        6)
            run_test "features/login.feature" "headed"
            ;;
        7)
            run_test "features/complete-ecommerce-journey.feature" "headed"
            ;;
        8)
            read -p "Enter feature file path (e.g., features/api-testing.feature): " featurePath
            if [ -f "$featurePath" ]; then
                run_test "$featurePath" "headed"
            else
                echo "File not found: $featurePath"
            fi
            ;;
        9)
            echo "Available browsers: chromium, firefox, webkit"
            read -p "Enter browser name: " browser
            read -p "Enter feature path (leave empty for all): " feature
            run_test "$feature" "headed" "$browser"
            ;;
        10)
            echo "Installing Playwright browsers..."
            npx playwright install
            echo "Browsers installed!"
            ;;
        11)
            echo "Opening test results..."
            if [ -f "test-results/report.html" ]; then
                if command -v xdg-open &> /dev/null; then
                    xdg-open "test-results/report.html"
                elif command -v open &> /dev/null; then
                    open "test-results/report.html"
                else
                    echo "Please open test-results/report.html in your browser"
                fi
            else
                echo "No test results found. Run tests first!"
            fi
            ;;
        0)
            echo "Exiting..."
            exit 0
            ;;
        *)
            echo "Invalid choice. Please try again."
            sleep 2
            ;;
    esac
    
    if [ "$choice" != "0" ]; then
        echo ""
        read -p "Press Enter to continue..."
    fi
done

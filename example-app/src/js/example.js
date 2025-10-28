import { CapacitorHealthSync } from '@sagun/capacitor-health-sync';

window.testEcho = () => {
    const inputValue = document.getElementById("echoInput").value;
    CapacitorHealthSync.echo({ value: inputValue })
}

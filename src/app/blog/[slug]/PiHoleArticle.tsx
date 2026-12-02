export default function PiHoleArticle() {
  return (
    <>
      <figure style={{ margin: "0 0 44px" }}><img src="/images/blog/raspberry-pi-pi-hole-ad-blocker.jpg" alt="Devices send DNS requests through a home router to Pi-hole on a Raspberry Pi, which filters domains before forwarding allowed requests upstream" width={1600} height={900} style={{ display: "block", width: "100%", height: "auto", borderRadius: 18 }} /></figure>
      <p>What if you could manage much of this from one small computer?</p>
      <p>With <a href="https://www.technoexcel.in/blog/object-detection-on-raspberry-pi-using-yolo" target="_blank" rel="noopener noreferrer">Raspberry Pi</a> and Pi-hole, you can build your own network-wide ad-blocking system. Instead of installing an ad blocker separately on every device, Pi-hole filters DNS requests before they reach advertising and tracking domains.</p>
      <p>You can take this project further by combining Pi-hole with Tailscale, allowing your connected devices to use the same DNS filtering system even when you're away from your home network.</p>
      <p>In this guide, we will explore how Pi-hole works, how to install it on Raspberry Pi, configure your router, test ad blocking, and extend the project using Tailscale.</p>
      <h2>1. What Is Pi-hole?</h2>
      <p>Pi-hole is an open-source network-level ad blocker that works as a DNS sinkhole.</p>
      <p>Normally, when you open a website or application, your device sends a DNS request to find the IP address associated with a domain name.</p>
      <p>Pi-hole sits between your devices and the upstream DNS server. It checks requested domains against configured blocklists.</p>
      <p>If a domain is allowed, Pi-hole forwards the DNS request to the upstream DNS provider.</p>
      <p>If a domain is blocked, Pi-hole prevents the request from resolving normally.</p>
      <p>This helps block many advertising and tracking domains across devices connected to your network.</p>
      <p>Unlike browser-based ad blockers, Pi-hole can also filter DNS requests from supported applications and smart devices.</p>
      <h2>2. How Does Raspberry Pi Pi-hole Ad Blocking Work?</h2>
      <p>The project uses Raspberry Pi as a dedicated DNS filtering server.</p>
      <p>Here is the basic workflow:</p>
      <ol>
        <li>A device connects to your home network.</li>
        <li>The device sends a DNS request.</li>
        <li>The request reaches Pi-hole running on Raspberry Pi.</li>
        <li>Pi-hole checks the requested domain against its blocklists.</li>
        <li>Allowed domains are forwarded to an upstream DNS provider.</li>
        <li>Blocked domains receive a response that prevents the connection to the advertising domain.</li>
      </ol>
      <p>The result is network-level filtering without needing to install a separate ad-blocking application on every device.</p>
      <h2>3. Hardware and Software Requirements</h2>
      <p>Before starting, prepare the following components.</p>
      <h3>Hardware</h3>
      <ul>
        <li>Raspberry Pi board (a compatible model such as Raspberry Pi Zero 2 W, Raspberry Pi 4 or Raspberry Pi 5)</li>
        <li>microSD card</li>
        <li>Compatible power supply</li>
        <li>Network connection (Ethernet or Wi-Fi)</li>
        <li>Another computer for preparing the microSD card and accessing the Raspberry Pi</li>
      </ul>
      <h3>Software</h3>
      <ul>
        <li>Raspberry Pi OS</li>
        <li>Raspberry Pi Imager</li>
        <li>Pi-hole</li>
        <li>Terminal or SSH client</li>
        <li>Web browser for accessing the Pi-hole dashboard</li>
      </ul>
      <p>For the advanced remote-access setup, you will also need Tailscale installed on your Raspberry Pi and the devices you want to connect.</p>
      <h2>4. Step-by-Step: Install Pi-hole on Raspberry Pi</h2>
      <h3>Step 1: Install Raspberry Pi OS</h3>
      <p><a href="https://www.raspberrypi.com/news/a-new-raspberry-pi-imager/" target="_blank" rel="noopener noreferrer">Download and install Raspberry Pi Imager on your computer</a></p>
      <p>Connect your microSD card and use the Imager to flash Raspberry Pi OS onto it.</p>
      <p>For a lightweight server setup, Raspberry Pi OS Lite is a suitable option.</p>
      <p>Configure your initial network and user settings, then boot your Raspberry Pi.</p>
      <h3>Step 2: <a href="https://raspberrypi-guide.github.io/networking/set-up-static-ip-address" target="_blank" rel="noopener noreferrer">Configure a Static IP Address</a></h3>
      <p>Pi-hole needs a consistent IP address so that other devices can always reach it.</p>
      <p>You can configure a DHCP reservation through your router using the Raspberry Pi's MAC address.</p>
      <p>Alternatively, configure a static IP using the supported network configuration method for your Raspberry Pi OS version.</p>
      <p>To check the current IP address, run:</p>
      <pre style={{ overflowX: "auto" }}><code>{"hostname -I"}</code></pre>
      <p>Note down the address. You will need it when configuring your router.</p>
      <h3>Step 3: Install Pi-hole</h3>
      <p>Open the Raspberry Pi terminal or connect through SSH.</p>
      <p>Update your system:</p>
      <pre style={{ overflowX: "auto" }}><code>{"sudo apt update\nsudo apt upgrade -y"}</code></pre>
      <p>Download and run the official Pi-hole installation script:</p>
      <pre style={{ overflowX: "auto" }}><code>{"curl -sSL https://install.pi-hole.net | bash"}</code></pre>
      <p>Security note: Piping a downloaded script directly into Bash executes it without giving you an opportunity to inspect it first. If you prefer to review the installer, download it and inspect the contents before running it.</p>
      <p>During installation:</p>
      <ul>
        <li>Select the correct network interface.</li>
        <li>Confirm your Raspberry Pi's IP address.</li>
        <li>Choose an upstream DNS provider.</li>
        <li>Select a blocklist.</li>
        <li>Enable the web administration interface.</li>
        <li>Choose your query logging and privacy preferences.</li>
      </ul>
      <p>Complete the installation and note the administrator password.</p>
      <h3>Step 4: Access the Pi-hole Dashboard</h3>
      <p>Open your browser and enter:</p>
      <pre style={{ overflowX: "auto" }}><code>{"http://<raspberry-pi-ip>/admin"}</code></pre>
      <p>Replace the placeholder with your Raspberry Pi's actual IP address.</p>
      <p>Log in using your administrator password.</p>
      <p>The <a href="https://www.technoexcel.in/blog/power-bi-kpi-dashboard" target="_blank" rel="noopener noreferrer">dashboard</a> allows you to monitor DNS queries, blocked domains and network activity.</p>
      <p>For Pi-hole v6, you can change the password using:</p>
      <pre style={{ overflowX: "auto" }}><code>{"pihole setpassword"}</code></pre>
      <h3>Step 5: Configure Your Router's DNS Settings</h3>
      <p>Installing Pi-hole alone does not automatically make every device use it.</p>
      <p>To enable network-wide filtering:</p>
      <ol>
        <li>Open your router's administration page.</li>
        <li>Find the DNS settings.</li>
        <li>Enter your Raspberry Pi's static IP address as the DNS server.</li>
        <li>Save the configuration.</li>
        <li>Reconnect your devices or renew their network connections if needed.</li>
      </ol>
      <p>Your router should now direct DNS requests from connected devices through Pi-hole.</p>
      <p>Important: Avoid adding an independent public DNS server as a secondary DNS entry if you expect all queries to pass through Pi-hole. Some devices may use that alternative resolver and bypass filtering.</p>
      <p>If your router does not support custom DNS settings, you can investigate using Pi-hole's DHCP server instead. Disable the router's DHCP service before enabling Pi-hole's DHCP service to avoid two DHCP servers operating on the same network.</p>
      <h2>5. How to Test Whether Pi-hole Is Working</h2>
      <p>After configuration, verify that your devices are actually using Pi-hole.</p>
      <p>Try these checks:</p>
      <ul>
        <li>Open the Pi-hole dashboard and monitor DNS queries.</li>
        <li>Visit a website where you normally see advertising.</li>
        <li>Check whether your device is using the Raspberry Pi IP as its DNS server.</li>
        <li>Use an ad-block testing website to evaluate filtering performance.</li>
      </ul>
      <p>The dashboard displays the number of DNS queries processed and the proportion blocked.</p>
      <p>Remember that DNS-based filtering cannot remove every advertisement. Ads served from the same domains as website content, certain video advertisements, cookie notices and other embedded content may still appear.</p>
      <h2>6. Advanced Extension: Block Ads Away from Home Using Tailscale</h2>
      <p>The basic Pi-hole setup works for devices using your home network's DNS configuration.</p>
      <p>But what happens when you connect your phone or laptop to public Wi-Fi or a different network?</p>
      <p>This is where Tailscale becomes useful.</p>
      <p>Tailscale creates a private network, called a tailnet, that allows your devices to communicate securely over different networks.</p>
      <p>By combining Tailscale with Pi-hole, you can configure your connected devices to use your Raspberry Pi as their DNS server even when you're away from home.</p>
      <h3>How the Tailscale Integration Works</h3>
      <p>The workflow looks like this:</p>
      <ol>
        <li>Install Tailscale on Raspberry Pi.</li>
        <li>Sign in and connect the Raspberry Pi to your tailnet.</li>
        <li>Install Tailscale on your phone, laptop or other supported devices.</li>
        <li>Configure Pi-hole to accept DNS requests through the appropriate Tailscale interface.</li>
        <li>Add the Raspberry Pi's Tailscale IP address as a custom nameserver in the Tailscale admin console.</li>
        <li>Enable the Override DNS servers setting.</li>
        <li>Connect your devices to the tailnet and test DNS filtering.</li>
      </ol>
      <p>When connected to the tailnet, your devices can use Pi-hole for DNS filtering even when they are outside your home network.</p>
      <p>Security consideration: Tailscale's guide includes an advanced Pi-hole interface setting called Permit all origins. Enabling it requires appropriate firewall protection and a strong administrator password. Do not expose the Pi-hole DNS service or administration dashboard openly to the internet.</p>
      <p>Also, devices need to be connected to the tailnet for this remote DNS setup to work.</p>
      <h2>7. Practical Applications of This Project</h2>
      <p>This project is useful for more than just blocking unwanted advertising.</p>
      <p>Some practical applications include:</p>
      <ul>
        <li>Home network management: Apply DNS filtering to devices connected to your home network.</li>
        <li>Smart device filtering: Filter many advertising and tracking domains requested by supported smart TVs, applications and IoT devices.</li>
        <li>Network monitoring: Use the Pi-hole dashboard to understand DNS activity and identify frequently requested domains.</li>
        <li>Privacy-focused browsing: Reduce requests to domains included in your configured tracking blocklists.</li>
        <li>Remote DNS filtering: Combine Pi-hole with Tailscale to use your filtering server while travelling or using other networks.</li>
      </ul>
      <h2>8. Skills You Can Learn from This Raspberry Pi Project</h2>
      <p>Building this project introduces you to several useful technical concepts:</p>
      <ul>
        <li>Linux command-line operations</li>
        <li>Raspberry Pi OS configuration</li>
        <li>DNS and domain resolution</li>
        <li>DHCP and static IP configuration</li>
        <li>Router and network administration</li>
        <li>Open-source software installation</li>
        <li>Network security fundamentals</li>
        <li>Remote connectivity using Tailscale</li>
        <li>Basic troubleshooting and monitoring</li>
      </ul>
      <p>It is a useful hands-on project for students exploring Linux, networking, embedded computing and system administration.</p>
      <h2>9. Common Issues and Troubleshooting</h2>
      <h3>Pi-hole dashboard is not opening</h3>
      <p>Check the Raspberry Pi's IP address, network connection and web interface installation.</p>
      <h3>Ads are still appearing</h3>
      <p>Confirm that the device is using Pi-hole as its DNS server. Check the query log and blocklists.</p>
      <h3>Internet stops working after changing DNS</h3>
      <p>Verify that Pi-hole is running and that its upstream DNS provider is reachable. Restore your previous DNS settings temporarily if necessary.</p>
      <h3>Remote DNS filtering is not working</h3>
      <p>Check that both devices are connected to the tailnet, the correct Tailscale IP is configured as the nameserver, and DNS override is enabled.</p>
      <h3>Some applications still show advertisements</h3>
      <p>Not every advertisement can be blocked through DNS filtering. Some advertising content shares domains with the actual service or content.</p>
      <h2>10. Conclusion</h2>
      <p>Building a network-wide ad blocker with <a href="https://www.raspberrypi.com/tutorials/running-pi-hole-on-a-raspberry-pi/" target="_blank" rel="noopener noreferrer">Raspberry Pi and Pi-hole</a> is a practical way to understand how DNS filtering works in real-world networks.</p>
      <p>You start with a small single-board computer, configure it as a DNS filtering server, connect it to your router and monitor network requests through a web dashboard.</p>
      <p>By adding Tailscale, you can extend the project beyond your home network and use your Pi-hole DNS server from other locations while connected to your private network.</p>
      <p>More importantly, this project provides practical exposure to Linux, networking, DNS, system configuration and security concepts.</p>
      <p>If you're interested in Raspberry Pi, Linux and networking projects, this is a useful project to <a href="https://www.technoexcel.in/courses" target="_blank" rel="noopener noreferrer">explore and extend</a>.</p>
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        <details><summary>1. Can Raspberry Pi be used as an ad blocker?</summary><p>Yes. Raspberry Pi can run Pi-hole, which filters DNS requests to configured advertising and tracking domains across a network.</p></details>
        <details><summary>2. Does Pi-hole block ads on every device?</summary><p>It can filter DNS requests from devices configured to use it. However, it cannot block every advertisement, and some content may bypass DNS-level filtering.</p></details>
        <details><summary>3. Is Pi-hole free to use?</summary><p>Pi-hole is free and open-source software. You still need compatible hardware and a network connection to run it.</p></details>
        <details><summary>4. Do I need a static IP address for Pi-hole?</summary><p>A stable IP address is strongly recommended so that devices can consistently find the Pi-hole DNS server.</p></details>
        <details><summary>5. Can I use Pi-hole outside my home network?</summary><p>Yes. You can combine Pi-hole with Tailscale and configure connected devices to use it as their DNS server remotely.</p></details>
        <details><summary>6. Does Pi-hole require a Raspberry Pi 5?</summary><p>No. Pi-hole can run on several compatible Raspberry Pi models, including lower-powered boards. Choose hardware according to your network and project requirements.</p></details>
        <details><summary>7. Can Pi-hole block YouTube advertisements?</summary><p>Pi-hole cannot reliably block all YouTube advertisements because advertising and video content can use shared domains and delivery infrastructure.</p></details>
        <details><summary>8. What is the difference between Pi-hole and a browser ad blocker?</summary><p>A browser ad blocker operates within a browser, while Pi-hole filters DNS requests at the network level for devices configured to use its DNS service.</p></details>
      </div>
    </>
  );
}

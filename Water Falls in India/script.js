// Information object containing travel details for each waterfall
const waterfallInfo = {
    jog: {
        title: "How to Reach Jog Falls",
        content: "<strong>By Air:</strong> Hubli Airport (approx 130 km) is the nearest airport. Mangalore Airport is another option.<br><br><strong>By Train:</strong> Talaguppa railway station is the closest, about 14 km away. Shimoga is a major railhead nearby.<br><br><strong>By Road:</strong> Well connected by KSRTC buses from Bangalore, Shimoga, and Mangalore."
    },
    dudhsagar: {
        title: "How to Reach Dudhsagar Falls",
        content: "<strong>By Air:</strong> Dabolim Airport in Goa is the nearest airport, about 70 km away.<br><br><strong>By Train:</strong> Kulem railway station is the nearest railhead. You can trek or take a jeep from here.<br><br><strong>By Road:</strong> You can take a taxi or bus to Kulem from Panjim or Madgaon, then hire a Bhagwan Mahavir Wildlife Sanctuary jeep."
    },
    athirappilly: {
        title: "How to Reach Athirappilly Falls",
        content: "<strong>By Air:</strong> Cochin International Airport (Kochi) is the nearest airport, roughly 55 km away.<br><br><strong>By Train:</strong> Chalakudy railway station is about 30 km away.<br><br><strong>By Road:</strong> Frequent buses and taxis are available from Chalakudy and Kochi."
    },
    nohkalikai: {
        title: "How to Reach Nohkalikai Falls",
        content: "<strong>By Air:</strong> Umroi Airport in Shillong is nearest, but Guwahati Airport (approx 160 km) is the most well-connected.<br><br><strong>By Train:</strong> Guwahati Railway Station in Assam is the closest major railhead.<br><br><strong>By Road:</strong> You need to reach Cherrapunji (Sohra) from Shillong via cab or bus, and the falls are a short drive from the Cherrapunji town center."
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const reachModalElement = document.getElementById('reachModal');
    const modalTitle = document.getElementById('reachModalLabel');
    const modalBody = document.getElementById('reachModalBody');

    // Bootstrap fires 'show.bs.modal' right before the modal is shown
    reachModalElement.addEventListener('show.bs.modal', function (event) {
        // Button that triggered the modal
        const button = event.relatedTarget;
        
        // Extract info from data-id attribute
        const waterfallId = button.getAttribute('data-id');
        const info = waterfallInfo[waterfallId];

        if (info) {
            // Update modal content
            modalTitle.textContent = info.title;
            modalBody.innerHTML = info.content;
        } else {
            modalTitle.textContent = "Information Unavailable";
            modalBody.innerHTML = "Sorry, we do not have travel information for this destination.";
        }
    });
});

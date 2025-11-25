(function () {
    const containerId = "tygia-vcb";
    const apiURL = "https://white-cloud-b873.tcnn2-k19.workers.dev/";

    function $(id) { return document.getElementById(id); }

    function renderError(msg) {
        $(containerId).innerHTML = `
            <div style="padding:6px;color:#b00;font-size:14px;">
                ${msg}
            </div>`;
    }

    function fetchData() {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", apiURL, true);

        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    try {
                        parseXML(xhr.responseText);
                    } catch (e) {
                        renderError("Không phân tích được dữ liệu");
                    }
                } else {
                    renderError("Không tải được dữ liệu");
                }
            }
        };

        xhr.send();
    }

    function parseXML(xmlText) {
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlText, "text/xml");

        const items = xml.getElementsByTagName("Exrate");
        if (!items || items.length === 0) {
            renderError("Không có dữ liệu tỷ giá");
            return;
        }

        let html = `
        <div style="
            max-height:145px;
            overflow-y:auto;
            border:1px solid #ddd;
            font-size:13px;
            line-height:18px;
        ">
        <table style="width:100%;border-collapse:collapse;">
            <thead>
                <tr style="background:#f5f5f5;">
                    <th style="padding:4px;border-bottom:1px solid #ddd;text-align:left;">Mã</th>
                    <th style="padding:4px;border-bottom:1px solid #ddd;">Mua</th>
                    <th style="padding:4px;border-bottom:1px solid #ddd;">Chuyển khoản</th>
                    <th style="padding:4px;border-bottom:1px solid #ddd;">Bán</th>
                </tr>
            </thead>
            <tbody>
        `;

        for (let i = 0; i < items.length; i++) {
            const c = items[i];
            const code = c.getAttribute("CurrencyCode");
            const buy = c.getAttribute("Buy");
            const transfer = c.getAttribute("Transfer");
            const sell = c.getAttribute("Sell");

            html += `
            <tr>
                <td style="padding:4px;border-bottom:1px solid #eee;">${code}</td>
                <td style="padding:4px;border-bottom:1px solid #eee;text-align:right;">${buy}</td>
                <td style="padding:4px;border-bottom:1px solid #eee;text-align:right;">${transfer}</td>
                <td style="padding:4px;border-bottom:1px solid #eee;text-align:right;">${sell}</td>
            </tr>`;
        }

        html += `
            </tbody>
        </table>
        </div>`;

        $(containerId).innerHTML = html;
    }

    window.addEventListener("DOMContentLoaded", fetchData);
})();

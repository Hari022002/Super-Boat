const navStyles = `
<style>
    body {
        padding-bottom: 70px;
        padding-left: 0;
        transition: padding 0.3s;
    }
    /* Fix for Flatpickr Readonly Background - respect transparent classes */
    .flatpickr-input[readonly]:not(.bg-transparent) {
        background-color: #fff !important;
        cursor: pointer;
    }
    .sidebar {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 250px;
        height: 100vh;
        background: #fff;
        border-right: 1px solid #e1e4e8;
        padding: 24px 0;
        z-index: 1000;
        flex-direction: column;
        overflow-y: auto;
    }
    .bottom-nav {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 70px;
        background: #fff;
        border-top: 1px solid #e1e4e8;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        z-index: 999;
        padding-bottom: env(safe-area-inset-bottom);
        box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
        overflow-x: auto;
        padding-left: 16px;
        padding-right: 16px;
        gap: 12px;
    }
    .bottom-nav::-webkit-scrollbar {
        display: none;
    }
    .nav-link {
        display: flex;
        flex-direction: column;
        align-items: center;
        color: #64748b;
        text-decoration: none;
        font-size: 11px;
        padding: 8px;
        border-radius: 8px;
        transition: all 0.2s;
        flex-shrink: 0;
        min-width: 65px;
    }
    .nav-link svg {
        width: 20px;
        height: 20px;
        margin-bottom: 4px;
        fill: currentColor;
    }
    .logo-area {
        display: none;
    }
    .nav-link.active {
        color: #0d5bd8;
        background-color: rgba(13, 91, 216, 0.05);
    }
    @media (min-width: 769px) {
        body {
            padding-bottom: 0;
            padding-left: 250px;
        }
        .sidebar {
            display: flex;
        }
        .logo-area {
            display: block;
            padding: 0 24px 24px;
        }
        .bottom-nav {
            display: none !important;
        }
        .nav-link {
            flex-direction: row;
            gap: 12px;
            font-size: 15px;
            padding: 12px 24px;
            margin: 4px 16px;
            font-weight: 500;
            color: #475569;
        }
        .nav-link svg {
            margin-bottom: 0;
            width: 20px;
            height: 20px;
        }
        .nav-link:hover {
            background: #f1f5f9;
            color: #0d5bd8;
        }
        .nav-link.active {
            background: #e0e7ff;
            color: #0d5bd8;
        }
        .page-container {
             max-width: 1000px;
        }
    }
    .nav-loader-overlay {
        position: fixed;
        inset: 0;
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 99999;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
    }
    .nav-loader-overlay.show {
        opacity: 1;
        pointer-events: all;
    }
    .nav-loader {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      box-shadow: 0 0 0 2px #1974fd;
    }
    .nav-waves {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #1e92ff;
      position: relative;
      overflow: hidden;
    }
    .nav-waves::before,
    .nav-waves::after {
      content: '';
      position: absolute;
      width: 200%;
      height: 200%;
      top: 0;
      left: 50%;
      transform: translate(-50%, -75%);
    }
    .nav-waves::before {
      background: #fff;
      border-radius: 45%;
      animation: nav-wave 5s linear infinite;
    }
    .nav-waves::after {
      background: rgba(255, 255, 255, .5);
      border-radius: 40%;
      animation: nav-wave 10s linear infinite;
    }
    @keyframes nav-wave {
      to {
        transform: translate(-50%, -75%) rotate(360deg)
      }
    }
    @media (max-width: 768px) {
        .table td .d-flex {
            flex-direction: row !important;
            justify-content: center;
        }
        .table td .btn {
            padding: 4px 8px;
            font-size: 12px;
        }
        .table td .btn svg {
            width: 14px;
            height: 14px;
        }
    }
</style>
`;

const menuItems = [
    { name: 'O-Dashboard', link: 'owner_dashboard.html', icon: '<path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5v-3zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5v-3zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5h-3z"/>' },
    { name: 'C-Dashboard', link: 'captain_dashboard.html', icon: '<path d="M8 1a2 2 0 0 1 2 2v2H5V3a2 2 0 0 1 2-2zm-5 6h10a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/>' },
    { name: 'Dev-Dashboard', link: 'backend_dev_dashboard.html', icon: '<path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492zM5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0z"/><path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52l-.094-.319zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115l.094-.319z"/>' },
    { name: 'Spare Category', link: 'category.html', icon: '<path d="M3 2v4.586l7 7L14.586 9l-7-7zM2 2a1 1 0 0 1 1-1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 2 6.586z"/><path d="M5.5 5a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1m0 1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M1 7.086a1 1 0 0 0 .293.707L8.75 15.25l-.043.043a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 0 7.586V3a1 1 0 0 1 1-1z"/>' },
    { name: 'Spare', link: 'spare.html', icon: '<path d="M1 0 0 1l2.2 3.081a1 1 0 0 0 .815.419h.07a1 1 0 0 1 .708.293l2.675 2.675-2.617 2.654A3.003 3.003 0 0 0 0 13a3 3 0 1 0 5.878-.851l2.654-2.617.968.968-.305.914a1 1 0 0 0 .242 1.023l3.356 3.356a1 1 0 0 0 1.414 0l1.586-1.586a1 1 0 0 0 0-1.414l-3.356-3.356a1 1 0 0 0-1.023-.242L10.5 9.5l-.96-.96 2.68-2.643A3.005 3.005 0 0 0 16 3c0-.269-.035-.53-.102-.777l-2.14 2.141L12 4l-.364-1.757L13.777.102a3 3 0 0 0-3.675 3.68L7.462 6.46 4.793 3.793a1 1 0 0 1-.293-.707v-.071a1 1 0 0 0-.419-.814L1 0Zm9.646 10.646a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708M3 11l.471.242.529.026.287.445.445.287.026.529L5 13l-.242.471-.026.529-.445.287-.287.445-.529.026L3 15l-.471-.242L2 14.732l-.287-.445L1.268 14l-.026-.529L1 13l.242-.471.026-.529.445-.287.287-.445.529-.026L3 11Z"/>' },
    { name: 'Vessel', link: 'vessel.html', icon: '<path d="M.036 11.735a1 1 0 0 1-.72-1.135 7.7 7.7 0 0 1 1.59-3.843 7.7 7.7 0 0 1 3.518-2.529C5.36 3.868 6.577 3 8 3s2.64.868 3.576 1.228c1.378.528 2.628 1.413 3.518 2.53a7.7 7.7 0 0 1 1.59 3.842 1 1 0 0 1-.72 1.135c-.322.045-.644-.029-.93-.162-.97-.45-1.928-1.425-2.91-2.955-.544-.847-1.112-1.487-1.748-1.897-.62-.4-1.282-.52-1.966-.35-.632.158-1.21.65-1.751 1.055-.658.492-1.396 1.047-2.31 1.047-.914 0-1.653-.555-2.31-1.047-.541-.405-1.12-.897-1.751-1.055-.684-.17-1.346-.051-1.966.35-.636.41-1.204 1.05-1.748 1.897-.982 1.53-1.94 2.505-2.91 2.955-.286.133-.608.207-.93.162"/>' },
    { name: 'Assign Captain', link: 'assign_captain.html', icon: '<path d="M15.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L12.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0z"/><path d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>' },
    { name: 'Crew', link: 'crew.html', icon: '<path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002a.274.274 0 0 1-.014.002H7.022ZM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/>' },
    { name: 'Auctioneers', link: 'owner_auctioneers.html', icon: '<path d="M13 2.5a1.5 1.5 0 0 1 3 0v11a1.5 1.5 0 0 1-3 0v-.214c-2.162-1.241-4.49-1.817-6.921-.742-3.83 1.69-6.318.498-6.968-.237a1 1 0 0 1-.111-1.246l2.964-4.225a1 1 0 0 1 1.411-.252c.691.464 1.63.856 2.627.856.918 0 1.944-.336 2.92-1.235C10.5 4.793 11.237 3.329 12 2.5zm1.5 0a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 .5.5v-12z"/>' },
    { name: 'Catchment Cat.', link: 'catchment_category.html', icon: '<path d="M3 2v4.586l7 7L14.586 9l-7-7zM2 2a1 1 0 0 1 1-1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 2 6.586z"/><path d="M5.5 5a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1m0 1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M1 7.086a1 1 0 0 0 .293.707L8.75 15.25l-.043.043a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 0 7.586V3a1 1 0 0 1 1-1z"/>' },
    { name: 'Captain Catchment ', link: 'captain_catchment.html', icon: '<path d="M3 2v4.586l7 7L14.586 9l-7-7zM2 2a1 1 0 0 1 1-1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 2 6.586z"/><path d="M5.5 5a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1m0 1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M1 7.086a1 1 0 0 0 .293.707L8.75 15.25l-.043.043a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 0 7.586V3a1 1 0 0 1 1-1z"/>' },
    { name: 'Captain Crew', link: 'captain_crew.html', icon: '<path d="M15.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L12.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0z"/><path d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>' },
    { name: 'Catchment', link: 'catchment.html', icon: '<path d="M2.522 5H2a.5.5 0 0 0-.494.574l1.372 9.149A1.5 1.5 0 0 0 4.36 16h7.278a1.5 1.5 0 0 0 1.483-1.277l1.373-9.149A.5.5 0 0 0 14 5h-.522A5.5 5.5 0 0 0 2.522 5zm1.005 0a4.5 4.5 0 0 1 8.945 0H3.527zm9.892 1-1.286 8.574a.5.5 0 0 1-.494.426H4.36a.5.5 0 0 1-.494-.426L2.58 6h10.838z"/>' },
    { name: 'Expense', link: 'expences.html', icon: '<path d="M12.136.326A1.5 1.5 0 0 1 14 1.78V3h.5A1.5 1.5 0 0 1 16 4.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 13.5v-9a1.5 1.5 0 0 1 1.432-1.499L12.136.326zM5.562 3H13V1.78a.5.5 0 0 0-.621-.484l-6.817 1.704zM1.5 4a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5z"/>' },
    { name: 'Expense', link: 'captain_expences.html', icon: '<path d="M12.136.326A1.5 1.5 0 0 1 14 1.78V3h.5A1.5 1.5 0 0 1 16 4.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 13.5v-9a1.5 1.5 0 0 1 1.432-1.499L12.136.326zM5.562 3H13V1.78a.5.5 0 0 0-.621-.484l-6.817 1.704zM1.5 4a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5z"/>' },
    { name: 'News', link: 'news_blogs.html', icon: '<path d="M0 2.5A1.5 1.5 0 0 1 1.5 1h11A1.5 1.5 0 0 1 14 2.5v10.528c0 .3-.05.654-.238.972h.738a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 1 1 0v9a1.5 1.5 0 0 1-1.5 1.5H1.497A1.497 1.497 0 0 1 0 13.5zM12 14c.37 0 .654-.211.853-.441.092-.106.147-.279.147-.531V2.5a.5.5 0 0 0-.5-.5h-11a.5.5 0 0 0-.5.5v11c0 .278.223.5.497.5z"/><path d="M2 3h10v2H2zm0 3h4v3H2zm0 4h4v1H2zm0 2h4v1H2zm5-6h2v1H7zm3 0h2v1h-2zM7 8h2v1H7zm3 0h2v1h-2zm-3 2h2v1H7zm3 0h2v1h-2zm-3 2h2v1H7zm3 0h2v1h-2z"/>' },
    { name: 'Captain Spare ', link: 'captain_spare.html', icon: '<path d="M3 2v4.586l7 7L14.586 9l-7-7zM2 2a1 1 0 0 1 1-1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 2 6.586z"/><path d="M5.5 5a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1m0 1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M1 7.086a1 1 0 0 0 .293.707L8.75 15.25l-.043.043a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 0 7.586V3a1 1 0 0 1 1-1z"/>' },
    { name: 'Captain News&Blogs ', link: 'captain_news.html', icon: '<path d="M3 2v4.586l7 7L14.586 9l-7-7zM2 2a1 1 0 0 1 1-1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 2 6.586z"/><path d="M5.5 5a.5.5 0 1 1 0-1 .5.5 0 0 1 0 1m0 1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M1 7.086a1 1 0 0 0 .293.707L8.75 15.25l-.043.043a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 0 7.586V3a1 1 0 0 1 1-1z"/>' },
    { name: 'Ads/Info', link: 'owner_ads.html', icon: '<path d="M12 2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h8zM4 1a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2H4zm3 2a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1H7zM3 5h10v9H3V5z"/>' },
    { name: 'Enquiries', link: 'owner_enquiries.html', icon: '<path d="M16 8c0 3.866-3.582 7-8 7a9.06 9.06 0 0 1-2.347-.306c-.584.234-1.253.464-2.013.635l-.038.008c-.287.06-.525-.224-.366-.44l.87-1.255a7.35 7.35 0 0 1-1.116-2.642C3 2.94 6.582 0 11 0c4.418 0 8 3.134 8 8M1.5 8c0 2.934 2.455 5.438 6.008 6.307l-.375.541a.576.576 0 0 0 .148.74c.266.182.63.14.86-.06l.738-1.066c.328.083.67.133 1.021.133 3.488 0 6.5-2.518 6.5-6.5S13.488 1.5 10 1.5 3.5 4.018 3.5 8"/>' },
    { name: 'Shipping Zones', link: 'captain_shipping_zones.html', icon: '<path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>' },
    { name: 'Salary Calculations', link: 'salary_calculation.html', icon: '<path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.5 7.5a.5.5 0 0 1 0 1H6.44l-.24.96l2 .9a.5.5 0 0 1-.4.9l-2-.9l-.24.96h5.05a.5.5 0 0 1 0 1h-5.46a.5.5 0 0 1-.49-.38l-1.5-6a.5.5 0 0 1 .49-.62h7.85zM7 5.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5"/>' },
    { name: 'Trip Management', link: 'trip_management.html', icon: '<path d="M8 16.016a7.5 7.5 0 0 0 1.962-14.74A1 1 0 0 0 9 0H7a1 1 0 0 0-.962 1.276A7.5 7.5 0 0 0 8 16.016m6.5-6a.5.5 0 0 0-.5.5v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 0-1 0v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 0-1 0v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 0-1 0v2a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 0-1 0v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 0-.5-.5H1a.5.5 0 0 0 0 1h.5v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2h.5a.5.5 0 0 0 0-1z"/>' },
    { name: 'Upload PFZ', link: 'owner_pfz_upload.html', icon: '<path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/><path d="M7.646 1.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 2.707V11.5a.5.5 0 0 1-1 0V2.707L5.354 4.854a.5.5 0 1 1-.708-.708l3-3z"/>' },
    { name: 'Warehouse Assign', link: 'owner_warehouse_assign.html', icon: '<path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2l-2.218-.887zm3.564 1.426L5.596 5 8 5.961 14.154 3.5l-2.404-.961zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923l6.5 2.6zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185-2.874a.5.5 0 0 1-.629-.928V6.838L1 4.239v7.923l6.5 2.6z"/>' },


];

function initNavigation() {
    document.head.insertAdjacentHTML('beforeend', navStyles);

    const currentFile = window.location.pathname.split('/').pop() || 'vessel.html';

    const currentRole = localStorage.getItem('userRole') || 'All';

    let sidebarLinks = '';
    let bottomNavLinks = '';

    menuItems.forEach(item => {
        let shouldShow = true;
        // Modules strictly for Backend Dev
        const backendOnlyLinks = ['news_blogs.html', 'owner_ads.html', 'owner_enquiries.html', 'owner_pfz_upload.html', 'backend_dev_dashboard.html'];

        if (currentRole === 'Owner') {
            if (item.link.startsWith('captain_')) shouldShow = false;
            if (backendOnlyLinks.includes(item.link)) shouldShow = false;
        } else if (currentRole === 'Captain') {
            if (!item.link.startsWith('captain_')) shouldShow = false;
        } else if (currentRole === 'Developer') {
            if (!backendOnlyLinks.includes(item.link)) shouldShow = false;
        } else {
            // Role is 'All' or unknown - Hide backend files from the default view
            if (backendOnlyLinks.includes(item.link)) shouldShow = false;
        }

        if (shouldShow) {
            const isActive = item.link === currentFile ? 'active' : '';
            const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">${item.icon}</svg>`;

            sidebarLinks += `
            <a href="${item.link}" class="nav-link ${isActive}" onclick="navigate(event, '${item.link}')">
                ${svgIcon}
                <span>${item.name}</span>
            </a>
        `;

            bottomNavLinks += `
            <a href="${item.link}" class="nav-link ${isActive}" onclick="navigate(event, '${item.link}')">
                ${svgIcon}
            </a>
        `;
        }
    });

    const isAllSelected = currentRole === 'All' ? 'selected' : '';
    const isOwnerSelected = currentRole === 'Owner' ? 'selected' : '';
    const isCaptainSelected = currentRole === 'Captain' ? 'selected' : '';
    const isDeveloperSelected = currentRole === 'Developer' ? 'selected' : '';

    const sidebarHTML = `
        <nav class="sidebar">
            <div class="logo-area d-flex align-items-center justify-content-between">
                <h4 class="fw-bold text-primary m-0">SuperBoat</h4>
                <select class="form-select form-select-sm w-auto border-0 bg-transparent text-muted fw-bold" style="font-size: 13px; cursor: pointer;" onchange="changeUserRole(this.value)">
                    <option value="All" ${isAllSelected}>All</option>    
                    <option value="Owner" ${isOwnerSelected}>Owner</option>
                    <option value="Captain" ${isCaptainSelected}>Captain</option>
                    ${currentRole === 'Owner' ? '' : `<option value="Developer" ${isDeveloperSelected}>Backend Dev</option>`}
                </select>
            </div>
            ${sidebarLinks}
        </nav>
    `;

    const bottomNavHTML = `
        <nav class="bottom-nav">
            ${bottomNavLinks}
            <div style="position:absolute; top:-40px; right:10px; background:white; padding:5px; border-radius:5px; border:1px solid #ddd;">
                 <select class="form-select form-select-sm" style="font-size: 10px;" onchange="changeUserRole(this.value)">
                    <option value="All" ${isAllSelected}>All</option> 
                    <option value="Owner" ${isOwnerSelected}>Owner</option>
                    <option value="Captain" ${isCaptainSelected}>Captain</option>
                    ${currentRole === 'Owner' ? '' : `<option value="Developer" ${isDeveloperSelected}>Backend Dev</option>`}
                </select>
            </div>
        </nav>
    `;

    const loaderHTML = `
        <div id="globalNavLoader" class="nav-loader-overlay">
            <div class="nav-loader">
                <div class="nav-waves"></div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('afterbegin', sidebarHTML);
    document.body.insertAdjacentHTML('beforeend', bottomNavHTML);
    document.body.insertAdjacentHTML('beforeend', loaderHTML);
}

function navigate(event, url) {
    event.preventDefault();

    const currentUrl = window.location.pathname.split('/').pop() || 'vessel.html';
    if (url === currentUrl) return;

    const loader = document.getElementById('globalNavLoader');
    if (loader) loader.classList.add('show');

    setTimeout(() => {
        window.location.href = url;
    }, 400);
}

function changeUserRole(role) {
    if (role === 'Captain') {
        window.location.href = 'captain_login.html';
        return;
    }
    if (role === 'Owner') {
        window.location.href = 'owner_login.html';
        return;
    }
    if (role === 'Developer') {
        window.location.href = 'backend_dev_login.html';
        return;
    }
    localStorage.setItem('userRole', role);
    location.reload();
}

function initGlobalDatePickers() {
    const applyFlatpickr = () => {
        const dateInputs = document.querySelectorAll('input[type="date"]');
        dateInputs.forEach(input => {
            if (input.classList.contains('flatpickr-input')) return;

            // Preserve existing attributes
            const attrs = {
                required: input.hasAttribute('required'),
                placeholder: input.getAttribute('placeholder') || 'Select Date',
                id: input.id
            };

            // Switch to text type to support placeholder and custom UI
            input.type = 'text';
            if (!input.getAttribute('placeholder')) {
                input.placeholder = attrs.placeholder;
            }

            // Detect if it's a Date of Birth for maxDate: today
            const isDOB = attrs.id.toLowerCase().includes('dob');

            flatpickr(input, {
                dateFormat: "Y-m-d",
                disableMobile: true,
                maxDate: isDOB ? "today" : null,
                allowInput: true,
                onChange: function (selectedDates, dateStr, instance) {
                    // Trigger native change/input events for existing validation logic
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                    input.dispatchEvent(new Event('input', { bubbles: true }));

                    // Specific fix for the clearError pattern used in many files
                    if (typeof window.clearError === 'function') {
                        window.clearError(input);
                    }
                }
            });
        });
    };

    // Load Flatpickr dynamically if not present
    if (!window.flatpickr) {
        // CSS
        if (!document.querySelector('link[href*="flatpickr"]')) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css';
            document.head.appendChild(link);
        }

        // JS
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/flatpickr';
        script.onload = () => {
            applyFlatpickr();
            // Observe for new date inputs (dynamic content)
            const observer = new MutationObserver(() => applyFlatpickr());
            observer.observe(document.body, { childList: true, subtree: true });
        };
        document.body.appendChild(script);
    } else {
        applyFlatpickr();
        const observer = new MutationObserver(() => applyFlatpickr());
        observer.observe(document.body, { childList: true, subtree: true });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initGlobalDatePickers();
    });
} else {
    initNavigation();
    initGlobalDatePickers();
}

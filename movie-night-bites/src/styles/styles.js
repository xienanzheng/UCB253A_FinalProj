// styles.js - all app styles

export const styles = {
  // layout
  container: {
    minHeight: "100vh",
    background: `
      radial-gradient(ellipse at 20% 0%, rgba(26, 42, 74, 0.9) 0%, transparent 40%),
      radial-gradient(ellipse at 85% 85%, rgba(26, 42, 74, 0.6) 0%, transparent 35%),
      #0a0a0f
    `,
    fontFamily: "'Inter', sans-serif",
    color: "#fff",
  },
  main: { maxWidth: "1200px", margin: "0 auto", padding: "0 24px 40px" },
  section: { marginBottom: "40px" },

  // header
  header: { textAlign: "center", padding: "60px 24px 20px" },
  logo: {
    fontSize: "42px",
    fontWeight: 700,
    margin: "0 0 12px 0",
    color: "#fff",
  },
  tagline: { fontSize: "17px", color: "#808080", margin: 0 },

  // navigation
  nav: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginBottom: "32px",
  },
  navButton: {
    padding: "12px 24px",
    fontSize: "14px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#808080",
    background: "transparent",
    border: "1px solid #2a2a35",
    borderRadius: "100px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  navButtonActive: { color: "#c8ee45", borderColor: "#c8ee45" },

  // search
  searchSection: { marginBottom: "24px" },
  searchContainer: {
    display: "flex",
    maxWidth: "650px",
    margin: "0 auto",
    borderRadius: "14px",
    overflow: "hidden",
    border: "1px solid #2a2a35",
    background: "rgba(26, 26, 36, 0.8)",
    alignItems: "center",
  },
  searchIconLeft: {
    padding: "0 18px",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  searchInput: {
    flex: 1,
    padding: "0 14px",
    height: "58px",
    fontSize: "16px",
    fontFamily: "'Inter', sans-serif",
    color: "#fff",
    background: "transparent",
    border: "none",
    outline: "none",
  },
  searchButton: {
    width: "58px",
    height: "58px",
    fontSize: "15px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#0a0a0f",
    background: "#c8ee45",
    border: "none",
    borderRadius: "0 14px 14px 0",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    flexShrink: 0,
  },
  searchSuggestions: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    marginTop: "20px",
    flexWrap: "wrap",
  },
  suggestionChip: {
    padding: "8px 16px",
    fontSize: "13px",
    fontWeight: 500,
    color: "#a0a0a0",
    background: "rgba(42, 42, 53, 0.6)",
    border: "1px solid #2a2a35",
    borderRadius: "100px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontFamily: "'Inter', sans-serif",
  },

  // featured section
  featuredSection: {
    marginTop: "60px",
    marginBottom: "40px",
    textAlign: "center",
  },
  featuredTitle: {
    fontSize: "20px",
    fontWeight: 600,
    color: "#fff",
    marginBottom: "8px",
  },
  featuredSubtitle: {
    fontSize: "14px",
    color: "#606060",
    marginBottom: "28px",
  },
  featuredGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    flexWrap: "wrap",
  },
  featuredCard: {
    width: "120px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  featuredPoster: {
    width: "120px",
    height: "180px",
    borderRadius: "10px",
    objectFit: "cover",
    border: "2px solid transparent",
    transition: "all 0.3s ease",
  },
  featuredMovieTitle: {
    fontSize: "12px",
    fontWeight: 500,
    color: "#a0a0a0",
    marginTop: "10px",
    textAlign: "center",
    lineHeight: 1.3,
  },

  // loading
  loading: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "80px 0",
    color: "#808080",
  },
  loadingContent: {
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  loadingText: { fontSize: "18px", fontWeight: 500, color: "#808080" },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #2a2a35",
    borderTopColor: "#c8ee45",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    marginBottom: "20px",
  },

  // section titles
  sectionTitle: {
    fontSize: "24px",
    fontWeight: 600,
    marginBottom: "24px",
    color: "#fff",
  },
  recipesTitle: {
    fontSize: "22px",
    fontWeight: 600,
    marginBottom: "24px",
    color: "#fff",
  },

  // movie grid
  moviesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: "24px",
  },
  movieCard: {
    borderRadius: "10px",
    overflow: "hidden",
    background: "rgba(26, 26, 36, 0.6)",
    border: "1px solid #2a2a35",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  moviePoster: {
    width: "100%",
    aspectRatio: "2/3",
    objectFit: "cover",
    display: "block",
  },
  noPoster: {
    width: "100%",
    aspectRatio: "2/3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    color: "#808080",
    background: "rgba(26, 26, 36, 0.6)",
  },
  movieInfo: { padding: "12px" },
  movieTitle: {
    fontSize: "14px",
    fontWeight: 600,
    margin: "0 0 4px 0",
    lineHeight: 1.3,
    color: "#fff",
    transition: "color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  movieYear: { fontSize: "12px", color: "#808080" },

  // selected movie detail
  backButton: {
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: 500,
    fontFamily: "'Inter', sans-serif",
    color: "#808080",
    background: "transparent",
    border: "1px solid #2a2a35",
    borderRadius: "100px",
    cursor: "pointer",
    marginBottom: "24px",
    transition: "all 0.2s ease",
  },
  selectedMovieCard: {
    display: "flex",
    gap: "32px",
    padding: "28px",
    background: "rgba(26, 26, 36, 0.6)",
    borderRadius: "16px",
    border: "1px solid #2a2a35",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  selectedMoviePoster: {
    width: "200px",
    minWidth: "200px",
    borderRadius: "12px",
    aspectRatio: "2/3",
    objectFit: "cover",
  },
  selectedMovieInfo: { flex: 1, minWidth: "280px" },
  selectedMovieTitle: {
    fontSize: "28px",
    fontWeight: 700,
    margin: "0 0 16px 0",
    color: "#fff",
  },
  selectedMovieOverview: {
    fontSize: "14px",
    lineHeight: 1.7,
    color: "#808080",
    margin: "0 0 24px 0",
  },
  pillsContainer: { display: "flex", flexWrap: "wrap", gap: "10px" },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 14px",
    fontSize: "13px",
    fontWeight: 500,
    color: "#fff",
    background: "#2a2a35",
    borderRadius: "100px",
  },

  // recipe grid
  recipesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "28px",
  },
  recipeCard: {
    borderRadius: "12px",
    overflow: "hidden",
    background: "rgba(26, 26, 36, 0.6)",
    border: "1px solid #2a2a35",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    height: "100%",
  },
  recipeImage: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    display: "block",
  },
  recipeInfo: {
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  cuisineTag: {
    display: "inline-block",
    padding: "5px 12px",
    fontSize: "10px",
    fontWeight: 600,
    color: "#c8ee45",
    background: "rgba(200, 238, 69, 0.1)",
    borderRadius: "100px",
    marginBottom: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    width: "fit-content",
  },
  recipeName: {
    fontSize: "16px",
    fontWeight: 600,
    margin: "0 0 12px 0",
    color: "#fff",
    transition: "color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    minHeight: "44px",
  },
  recipeTags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "16px",
  },
  recipeTag: {
    display: "inline-flex",
    alignItems: "center",
    padding: "5px 10px",
    fontSize: "10px",
    fontWeight: 600,
    borderRadius: "6px",
  },
  recipeActions: {
    marginTop: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  // buttons
  saveButton: {
    width: "100%",
    padding: "12px",
    fontSize: "13px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#0a0a0f",
    background: "#c8ee45",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  expandButton: {
    width: "100%",
    padding: "10px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: "'Inter', sans-serif",
    color: "#c8ee45",
    background: "transparent",
    border: "1px solid #2a2a35",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    transition: "all 0.2s ease",
  },

  // ingredients list
  ingredientsList: {
    background: "rgba(10, 10, 15, 0.8)",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "12px",
    maxHeight: "250px",
    overflowY: "auto",
  },
  recipeInstructions: {
    marginBottom: "16px",
    paddingBottom: "16px",
    borderBottom: "1px solid #2a2a35",
  },
  instructionsTitle: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#c8ee45",
    margin: "0 0 8px 0",
  },
  instructionsText: {
    fontSize: "12px",
    color: "#a0a0a0",
    lineHeight: 1.6,
    margin: 0,
  },
  ingredientsTitle: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#c8ee45",
    margin: "0 0 12px 0",
  },
  ingredientItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    padding: "4px 0",
  },
  ingredientBullet: { color: "#c8ee45", fontWeight: 600 },
  ingredientText: { fontSize: "12px", color: "#a0a0a0", lineHeight: 1.4 },

  // empty state
  emptyState: { textAlign: "center", padding: "80px 24px" },
  emptyTitle: {
    fontSize: "24px",
    fontWeight: 600,
    marginBottom: "12px",
    color: "#fff",
  },
  emptyText: { fontSize: "15px", color: "#808080", marginBottom: "24px" },
  ctaButton: {
    padding: "14px 28px",
    fontSize: "15px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#0a0a0f",
    background: "#c8ee45",
    border: "none",
    borderRadius: "100px",
    cursor: "pointer",
  },

  // saved pairings
  savedGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "24px",
  },
  savedCard: {
    background: "rgba(26, 26, 36, 0.6)",
    borderRadius: "14px",
    border: "1px solid #2a2a35",
    padding: "24px",
  },
  savedImages: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    marginBottom: "20px",
  },
  savedMovieImg: { width: "60px", borderRadius: "8px" },
  plusIcon: { fontSize: "18px", color: "#c8ee45", fontWeight: 600 },
  savedRecipeImg: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    objectFit: "cover",
  },
  savedInfo: { textAlign: "center" },
  savedMovieTitle: {
    fontSize: "14px",
    fontWeight: 600,
    margin: "0 0 4px 0",
    color: "#fff",
  },
  pairingWith: {
    display: "block",
    fontSize: "11px",
    color: "#808080",
    textTransform: "uppercase",
    letterSpacing: "1px",
    margin: "8px 0",
  },
  savedRecipeName: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#c8ee45",
    margin: "0 0 4px 0",
  },
  savedCuisine: {
    display: "block",
    fontSize: "12px",
    color: "#808080",
    marginBottom: "16px",
  },
  savedActions: { display: "flex", flexDirection: "column", gap: "10px" },
  inviteButton: {
    padding: "12px 18px",
    fontSize: "13px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#0a0a0f",
    background: "#c8ee45",
    border: "none",
    borderRadius: "100px",
    cursor: "pointer",
  },
  removeButton: {
    padding: "10px 18px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: "'Inter', sans-serif",
    color: "#808080",
    background: "transparent",
    border: "1px solid #2a2a35",
    borderRadius: "100px",
    cursor: "pointer",
  },

  // modal
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.85)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px",
    animation: "fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  modal: {
    background: "rgba(26, 26, 36, 0.95)",
    borderRadius: "20px",
    border: "1px solid #2a2a35",
    padding: "32px",
    maxWidth: "450px",
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    position: "relative",
    animation: "popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  modalClose: {
    position: "absolute",
    top: "16px",
    right: "16px",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: "#2a2a35",
    border: "2px solid #2a2a35",
    color: "#808080",
    fontSize: "16px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
  },
  modalHeader: {
    marginBottom: "24px",
    display: "flex",
    justifyContent: "center",
  },
  modalTitle: {
    fontSize: "22px",
    fontWeight: 600,
    margin: 0,
    color: "#fff",
    textAlign: "center",
    width: "100%",
  },
  modalPairing: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
    background: "rgba(10, 10, 15, 0.8)",
    borderRadius: "12px",
    padding: "16px",
    marginBottom: "24px",
  },
  modalMovieTitle: { fontSize: "14px", fontWeight: 600, color: "#fff" },
  modalPairingWith: { fontSize: "16px", color: "#808080" },
  modalRecipeName: { fontSize: "14px", fontWeight: 600, color: "#c8ee45" },
  modalForm: { marginBottom: "24px" },
  formGroup: { marginBottom: "16px" },
  formLabel: {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    marginBottom: "8px",
    color: "#808080",
  },
  formInput: {
    width: "100%",
    padding: "14px 16px",
    fontSize: "15px",
    fontFamily: "'Inter', sans-serif",
    color: "#fff",
    background: "rgba(10, 10, 15, 0.8)",
    border: "1px solid #2a2a35",
    borderRadius: "10px",
    outline: "none",
  },
  formTextarea: {
    width: "100%",
    padding: "14px 16px",
    fontSize: "15px",
    fontFamily: "'Inter', sans-serif",
    color: "#fff",
    background: "rgba(10, 10, 15, 0.8)",
    border: "1px solid #2a2a35",
    borderRadius: "10px",
    outline: "none",
    resize: "vertical",
  },
  modalActions: { display: "flex", flexDirection: "column", gap: "10px" },
  calendarButton: {
    display: "block",
    padding: "14px 24px",
    fontSize: "14px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#0a0a0f",
    background: "#c8ee45",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    textAlign: "center",
    textDecoration: "none",
  },
  copyButton: {
    padding: "14px 24px",
    fontSize: "14px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#fff",
    background: "transparent",
    border: "1px solid #2a2a35",
    borderRadius: "10px",
    cursor: "pointer",
  },

  // load more button
  loadMoreContainer: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
  },
  loadMoreButton: {
    padding: "14px 32px",
    fontSize: "14px",
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: "#0a0a0f",
    background: "#c8ee45",
    border: "none",
    borderRadius: "100px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  // footer
  footer: {
    textAlign: "center",
    padding: "48px 24px",
    color: "#505050",
    fontSize: "13px",
  },

  // confetti
  confettiContainer: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: "none",
    zIndex: 2000,
    overflow: "hidden",
  },
  goldDot: {
    position: "absolute",
    top: "-20px",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg, #ffd700 0%, #ffec8b 50%, #daa520 100%)",
    boxShadow: "0 0 6px #ffd700",
    animation: "confettiFall 2s ease-out forwards",
  },

  // notification
  notificationOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1500,
    animation: "fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  notificationModal: {
    background: "rgba(26, 26, 36, 0.95)",
    border: "2px solid #c8ee45",
    borderRadius: "24px",
    padding: "40px 48px",
    textAlign: "center",
    animation: "popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
    boxShadow: "0 16px 64px rgba(200, 238, 69, 0.2)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  notificationIconLarge: {
    marginBottom: "16px",
    animation: "pop 0.5s ease-out 0.2s",
    display: "flex",
    justifyContent: "center",
  },
  notificationTitle: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#fff",
    margin: "0 0 16px 0",
  },
  notificationText: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  notificationMovie: { fontSize: "16px", fontWeight: 600, color: "#fff" },
  notificationPlus: { fontSize: "18px", color: "#808080" },
  notificationRecipe: { fontSize: "16px", fontWeight: 600, color: "#c8ee45" },
};

// css keyframes - inject into document
export const globalStyles = `
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes popIn { 
    0% { transform: scale(0.8) translateY(20px); opacity: 0; }
    60% { transform: scale(1.02) translateY(-5px); opacity: 1; }
    100% { transform: scale(1) translateY(0); opacity: 1; }
  }
  @keyframes fadeOut { 0% { opacity: 1; } 80% { opacity: 1; } 100% { opacity: 0; } }
  @keyframes confettiFall {
    0% { transform: translateY(-20px) rotate(0deg) scale(0); opacity: 0; }
    10% { transform: translateY(0) rotate(45deg) scale(1); opacity: 1; }
    100% { transform: translateY(100vh) rotate(720deg) scale(0.5); opacity: 0; }
  }
  @keyframes confettiPop {
    0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
    30% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.2); opacity: 1; }
    100% { transform: translate(calc(-50% + var(--tx) * 1.5), calc(-50% + var(--ty) + 40px)) scale(0); opacity: 0; }
  }
  @keyframes pop { 0% { transform: scale(1); } 50% { transform: scale(1.2); } 100% { transform: scale(1); } }
  @keyframes fadeIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
  @keyframes fadeOutScale { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(0.95); } }
  @keyframes popOut { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(0.8) translateY(20px); } }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { 
    margin: 0; 
    padding: 0; 
    border: none; 
    background: 
      radial-gradient(ellipse at 20% 0%, rgba(26, 42, 74, 0.9) 0%, transparent 40%),
      radial-gradient(ellipse at 85% 85%, rgba(26, 42, 74, 0.6) 0%, transparent 35%),
      #0a0a0f;
    min-height: 100vh;
  }
  input[type="date"]::-webkit-calendar-picker-indicator,
  input[type="time"]::-webkit-calendar-picker-indicator { filter: invert(1); }
`;

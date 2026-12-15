import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getFirestore, collection, addDoc, onSnapshot, serverTimestamp, deleteDoc, doc
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD0Gtv43CVBXjff5NVUR4FLp4621GHsRQ0",
  authDomain: "mini-toolkit.firebaseapp.com",
  projectId: "mini-toolkit",
  storageBucket: "mini-toolkit.firebasestorage.app",
  messagingSenderId: "805511448383",
  appId: "1:805511448383:web:11be15650c3beefbcbf58a"
};

const ADMIN_EMAILS = [
  "jk424485@gmail.com"
];

const GUARD_CONFIG = {
  cooldownMs: 30 * 1000,
  burstWindowMs: 5 * 60 * 1000,
  burstMaxCount: 3,
  dailyWindowMs: 24 * 60 * 60 * 1000,
  dailyMaxCount: 15,
  minFillTimeMs: 2000,
  minContentLen: 2,
  maxContentLen: 500,
  minPasswordLen: 4,
  maxPasswordLen: 20,
  maxAuthorLen: 20,
  maxUrlCount: 2,
  storageKey: "comment_guard_all_hub_v1"
};

const HUB_I18N = {
  en: {
    pageTitle: "All Comments & Feedback",
    pageDesc: "Browse, search, and reply to user feedback across every Mini Toolkit utility from one unified view.",
    docTitle: "All Comments & Feedback — Mini Toolkit",
    statTotal: "Total Comments",
    statUnanswered: "Unanswered",
    statTools: "Active Tools",
    allTools: "All Tools",
    generalTool: "General / Site Feedback",
    searchPh: "Search comments, nicknames, or tools...",
    unansweredOnly: "Unanswered only",
    unansweredBadge: "Unanswered",
    composerToggle: "+ Leave a new comment",
    shownCount: (n) => `${n} Thread${n === 1 ? "" : "s"}`,
    loading: "Loading comments...",
    empty: "No matching comments found.",
    nick: "Nickname (required)",
    pw: "Password 4~20 chars (for delete)",
    body: "Leave a comment without signing in. (Spam/flooding is automatically blocked)",
    submit: "Post Comment",
    submitting: "Posting...",
    waitSec: (s) => `Wait ${s}s`,
    admin: "🔐 Admin",
    adminActive: "🛡️ Admin Mode (Logout)",
    adminTitle: "Admin Login",
    adminLogoutTitle: "Click to logout",
    adminBadge: "Admin",
    reply: "Reply",
    close: "Close",
    replyAuthorPh: "Admin nickname",
    replyDefaultAuthor: "Admin",
    replyPh: "Write an admin reply...",
    replySubmit: "Post Reply",
    replyCancel: "Cancel",
    deleteTitle: "Delete",
    justNow: "Just now",
    deletedParent: "This comment was deleted.",
    noticeLabel: "Notice",
    loadErr: "Failed to load comments: ",
    msgPosted: "Comment posted.",
    msgPostFail: "Failed to post comment: ",
    msgReplyPosted: "Admin reply posted.",
    msgReplyFail: "Failed to post reply: ",
    msgDeleted: "Comment deleted.",
    msgDeleteFail: "Delete failed: ",
    msgAdminIn: "Signed in as admin. You can now reply to comments.",
    msgAdminOut: "Signed out of admin mode.",
    msgAdminDeny: "This account is not authorized as an admin.",
    msgAdminErr: "Admin sign-in failed: ",
    msgAdminReq: "Admin permission required.",
    confirmAdminDel: "Delete this comment with admin permission?",
    alertAdminProtected: "Admin comments cannot be deleted by guests.",
    promptPw: "Enter the password set when posting this comment:",
    alertWrongPw: "Incorrect password.",
    errTooFast: "Submitted too quickly. Please try again in a moment.",
    errNick: "Please enter a nickname (1–20 characters).",
    errPw: "Password must be 4–20 characters.",
    errContent: "Comment must be 2–500 characters.",
    errReplyLen: "Reply must be 2–500 characters.",
    errRepeat: "Repeated characters are not allowed.",
    errUrl: "Up to 2 links are allowed per comment.",
    errCooldown: (s) => `Please wait ${s}s before posting again.`,
    errBurst: "Too many comments in a short time (max 3 per 5 minutes).",
    errDaily: "Daily comment limit reached (max 15 per 24 hours).",
    errDupLocal: "You cannot post the exact same comment twice in a row.",
    errDupRecent: "An identical recent comment already exists.",
    errInvalidTool: "Please select a valid tool."
  },
  ko: {
    pageTitle: "전체 댓글 모음",
    pageDesc: "모든 Mini Toolkit 웹 툴에 남겨진 사용자 댓글과 피드백을 한곳에서 모아 보고 검색하고 답글을 달 수 있습니다.",
    docTitle: "전체 댓글 모음 — Mini Toolkit",
    statTotal: "전체 댓글",
    statUnanswered: "답변 대기",
    statTools: "댓글 있는 툴",
    allTools: "전체 툴",
    generalTool: "사이트 전체 · 자유 의견",
    searchPh: "댓글 내용, 닉네임, 툴 이름 검색...",
    unansweredOnly: "미답변만 보기",
    unansweredBadge: "답변 대기",
    composerToggle: "+ 새 댓글 작성하기",
    shownCount: (n) => `원댓글 ${n}개`,
    loading: "댓글을 불러오는 중...",
    empty: "조건에 맞는 댓글이 없습니다.",
    nick: "닉네임 (필수)",
    pw: "비밀번호 4~20자 (삭제용)",
    body: "로그인 없이 자유롭게 댓글을 남겨보세요. (연속·도배성 댓글은 자동 차단됩니다)",
    submit: "댓글 등록",
    submitting: "등록 중...",
    waitSec: (s) => `${s}초 후 가능`,
    admin: "🔐 관리자",
    adminActive: "🛡️ 운영자 모드 (로그아웃)",
    adminTitle: "운영자 로그인",
    adminLogoutTitle: "클릭하면 운영자 로그아웃",
    adminBadge: "운영자",
    reply: "답글",
    close: "닫기",
    replyAuthorPh: "운영자 닉네임",
    replyDefaultAuthor: "운영자",
    replyPh: "운영자 답글을 입력하세요...",
    replySubmit: "답글 등록",
    replyCancel: "취소",
    deleteTitle: "삭제",
    justNow: "방금 전",
    deletedParent: "삭제된 댓글입니다.",
    noticeLabel: "알림",
    loadErr: "댓글을 불러오지 못했습니다: ",
    msgPosted: "댓글이 등록되었습니다.",
    msgPostFail: "댓글 등록에 실패했습니다: ",
    msgReplyPosted: "운영자 답글이 등록되었습니다.",
    msgReplyFail: "답글 등록 실패: ",
    msgDeleted: "댓글이 삭제되었습니다.",
    msgDeleteFail: "삭제 실패: ",
    msgAdminIn: "운영자 모드로 로그인되었습니다. 이제 댓글에 답글을 달 수 있습니다.",
    msgAdminOut: "운영자 모드에서 로그아웃되었습니다.",
    msgAdminDeny: "등록된 운영자 계정이 아닙니다.",
    msgAdminErr: "운영자 로그인 실패: ",
    msgAdminReq: "운영자 권한이 필요합니다.",
    confirmAdminDel: "운영자 권한으로 이 댓글을 삭제하시겠습니까?",
    alertAdminProtected: "운영자 댓글은 삭제할 수 없습니다.",
    promptPw: "댓글 작성 시 설정한 비밀번호를 입력하세요:",
    alertWrongPw: "비밀번호가 일치하지 않습니다.",
    errTooFast: "너무 빠르게 제출되었습니다. 잠시 후 다시 시도해주세요.",
    errNick: "닉네임은 1~20자로 입력해주세요.",
    errPw: "비밀번호는 4~20자로 입력해주세요.",
    errContent: "댓글 내용은 2~500자로 입력해주세요.",
    errReplyLen: "답글은 2~500자로 입력해주세요.",
    errRepeat: "같은 문자를 과도하게 반복한 댓글은 등록할 수 없습니다.",
    errUrl: "스팸 방지를 위해 링크는 최대 2개까지만 포함할 수 있습니다.",
    errCooldown: (s) => `연속 댓글 방지를 위해 ${s}초 후에 다시 등록할 수 있습니다.`,
    errBurst: "짧은 시간 내 댓글 등록이 너무 많습니다. (5분당 최대 3개)",
    errDaily: "하루 최대 댓글 등록 횟수(15개)를 초과했습니다.",
    errDupLocal: "방금 등록한 댓글과 동일한 내용은 연속으로 등록할 수 없습니다.",
    errDupRecent: "최근 등록된 댓글과 동일한 내용이 이미 존재합니다.",
    errInvalidTool: "올바른 대상 툴을 선택해주세요."
  },
  zh: {
    pageTitle: "全部评论汇总",
    pageDesc: "在一个页面浏览、搜索并回复所有 Mini Toolkit 工具的用户评论与反馈。",
    docTitle: "全部评论汇总 — Mini Toolkit",
    statTotal: "评论总数",
    statUnanswered: "待回复",
    statTools: "有评论的工具",
    allTools: "全部工具",
    generalTool: "站点综合反馈",
    searchPh: "搜索评论内容、昵称或工具名称...",
    unansweredOnly: "仅看未回复",
    unansweredBadge: "待回复",
    composerToggle: "+ 发表新评论",
    shownCount: (n) => `${n} 条主题评论`,
    loading: "正在加载评论...",
    empty: "未找到匹配的评论。",
    nick: "昵称（必填）",
    pw: "密码 4~20位（用于删除）",
    body: "无需登录即可自由发表评论。（连续刷屏将被自动拦截）",
    submit: "发布评论",
    submitting: "发布中...",
    waitSec: (s) => `${s}秒后可发`,
    admin: "🔐 管理员",
    adminActive: "🛡️ 管理员模式（退出）",
    adminTitle: "管理员登录",
    adminLogoutTitle: "点击退出管理员",
    adminBadge: "管理员",
    reply: "回复",
    close: "关闭",
    replyAuthorPh: "管理员昵称",
    replyDefaultAuthor: "管理员",
    replyPh: "输入管理员回复...",
    replySubmit: "发布回复",
    replyCancel: "取消",
    deleteTitle: "删除",
    justNow: "刚刚",
    deletedParent: "该评论已被删除。",
    noticeLabel: "提示",
    loadErr: "加载评论失败：",
    msgPosted: "评论已发布。",
    msgPostFail: "发布评论失败：",
    msgReplyPosted: "管理员回复已发布。",
    msgReplyFail: "回复失败：",
    msgDeleted: "评论已删除。",
    msgDeleteFail: "删除失败：",
    msgAdminIn: "已登录管理员模式，现在可以回复评论。",
    msgAdminOut: "已退出管理员模式。",
    msgAdminDeny: "该账号不是已注册的管理员。",
    msgAdminErr: "管理员登录失败：",
    msgAdminReq: "需要管理员权限。",
    confirmAdminDel: "确定使用管理员权限删除此评论吗？",
    alertAdminProtected: "管理员评论无法删除。",
    promptPw: "请输入发布评论时设置的密码：",
    alertWrongPw: "密码不正确。",
    errTooFast: "提交过快，请稍后再试。",
    errNick: "昵称需为 1~20 个字符。",
    errPw: "密码需为 4~20 个字符。",
    errContent: "评论内容需为 2~500 个字符。",
    errReplyLen: "回复内容需为 2~500 个字符。",
    errRepeat: "不能连续重复同一字符。",
    errUrl: "每条评论最多包含 2 个链接。",
    errCooldown: (s) => `请等待 ${s} 秒后再发表评论。`,
    errBurst: "短时间内评论过多（5分钟最多3条）。",
    errDaily: "已达到每日评论上限（24小时最多15条）。",
    errDupLocal: "不能连续发布完全相同的评论。",
    errDupRecent: "近期已存在相同内容的评论。",
    errInvalidTool: "请选择有效的工具。"
  },
  hi: {
    pageTitle: "सभी टिप्पणियाँ और फ़ीडबैक",
    pageDesc: "Mini Toolkit के सभी टूल्स पर उपयोगकर्ता टिप्पणियाँ एक ही स्थान पर देखें, खोजें और उत्तर दें।",
    docTitle: "सभी टिप्पणियाँ — Mini Toolkit",
    statTotal: "कुल टिप्पणियाँ",
    statUnanswered: "अनुत्तरित",
    statTools: "सक्रिय टूल्स",
    allTools: "सभी टूल्स",
    generalTool: "सामान्य / साइट फ़ीडबैक",
    searchPh: "टिप्पणी, उपनाम या टूल खोजें...",
    unansweredOnly: "केवल अनुत्तरित",
    unansweredBadge: "अनुत्तरित",
    composerToggle: "+ नई टिप्पणी लिखें",
    shownCount: (n) => `${n} थ्रेड`,
    loading: "टिप्पणियाँ लोड हो रही हैं...",
    empty: "कोई मिलती-जुलती टिप्पणी नहीं मिली।",
    nick: "उपनाम (आवश्यक)",
    pw: "पासवर्ड 4~20 अक्षर (हटाने हेतु)",
    body: "बिना लॉगिन किए स्वतंत्र रूप से टिप्पणी लिखें। (स्पैम अपने-आप ब्लॉक होता है)",
    submit: "टिप्पणी पोस्ट करें",
    submitting: "पोस्ट हो रहा है...",
    waitSec: (s) => `${s}s प्रतीक्षा करें`,
    admin: "🔐 एडमिन",
    adminActive: "🛡️ एडमिन मोड (लॉगआउट)",
    adminTitle: "एडमिन लॉगिन",
    adminLogoutTitle: "लॉगआउट करने के लिए क्लिक करें",
    adminBadge: "एडमिन",
    reply: "उत्तर",
    close: "बंद करें",
    replyAuthorPh: "एडमिन नाम",
    replyDefaultAuthor: "एडमिन",
    replyPh: "एडमिन उत्तर लिखें...",
    replySubmit: "उत्तर पोस्ट करें",
    replyCancel: "रद्द करें",
    deleteTitle: "हटाएं",
    justNow: "अभी",
    deletedParent: "यह टिप्पणी हटा दी गई है।",
    noticeLabel: "सूचना",
    loadErr: "टिप्पणियाँ लोड नहीं हो सकीं: ",
    msgPosted: "टिप्पणी पोस्ट की गई।",
    msgPostFail: "टिप्पणी पोस्ट करने में विफल: ",
    msgReplyPosted: "एडमिन उत्तर पोस्ट किया गया।",
    msgReplyFail: "उत्तर विफल: ",
    msgDeleted: "टिप्पणी हटा दी गई।",
    msgDeleteFail: "हटाने में विफल: ",
    msgAdminIn: "एडमिन मोड में लॉगिन हो गया। अब आप उत्तर दे सकते हैं।",
    msgAdminOut: "एडमिन मोड से लॉगआउट हो गया।",
    msgAdminDeny: "यह खाता पंजीकृत एडमिन नहीं है।",
    msgAdminErr: "एडमिन लॉगिन विफल: ",
    msgAdminReq: "एडमिन अनुमति आवश्यक है।",
    confirmAdminDel: "क्या एडमिन अधिकार से यह टिप्पणी हटाएं?",
    alertAdminProtected: "एडमिन टिप्पणियाँ हटाई नहीं जा सकतीं।",
    promptPw: "टिप्पणी करते समय सेट किया पासवर्ड दर्ज करें:",
    alertWrongPw: "गलत पासवर्ड।",
    errTooFast: "बहुत तेज़ सबमिट किया गया। कृपया क्षण भर बाद प्रयास करें।",
    errNick: "उपनाम 1~20 अक्षरों का होना चाहिए।",
    errPw: "पासवर्ड 4~20 अक्षरों का होना चाहिए।",
    errContent: "टिप्पणी 2~500 अक्षरों की होनी चाहिए।",
    errReplyLen: "उत्तर 2~500 अक्षरों का होना चाहिए।",
    errRepeat: "एक ही अक्षर की अत्यधिक पुनरावृत्ति की अनुमति नहीं है।",
    errUrl: "अधिकतम 2 लिंक की अनुमति है।",
    errCooldown: (s) => `कृपया पुनः पोस्ट करने के लिए ${s} सेकंड प्रतीक्षा करें।`,
    errBurst: "कम समय में बहुत अधिक टिप्पणियाँ (5 मिनट में अधिकतम 3)।",
    errDaily: "दैनिक सीमा समाप्त हो गई है (24 घंटे में अधिकतम 15)।",
    errDupLocal: "लगातार एक जैसी टिप्पणी पोस्ट नहीं की जा सकती।",
    errDupRecent: "हाल ही में ऐसी ही टिप्पणी पहले से मौजूद है।",
    errInvalidTool: "कृपया मान्य टूल चुनें।"
  },
  es: {
    pageTitle: "Todos los Comentarios",
    pageDesc: "Explora, busca y responde comentarios de todas las herramientas de Mini Toolkit en un solo lugar.",
    docTitle: "Todos los Comentarios — Mini Toolkit",
    statTotal: "Comentarios",
    statUnanswered: "Sin respuesta",
    statTools: "Herramientas",
    allTools: "Todas las herramientas",
    generalTool: "General / Sitio",
    searchPh: "Buscar comentarios, apodos o herramientas...",
    unansweredOnly: "Solo sin respuesta",
    unansweredBadge: "Pendiente",
    composerToggle: "+ Escribir un comentario",
    shownCount: (n) => `${n} hilo${n === 1 ? "" : "s"}`,
    loading: "Cargando comentarios...",
    empty: "No hay comentarios que coincidan.",
    nick: "Apodo (obligatorio)",
    pw: "Contraseña 4~20 car. (para borrar)",
    body: "Deja un comentario sin iniciar sesión. (El spam se bloquea automáticamente)",
    submit: "Publicar",
    submitting: "Publicando...",
    waitSec: (s) => `Espera ${s}s`,
    admin: "🔐 Admin",
    adminActive: "🛡️ Modo Admin (Salir)",
    adminTitle: "Acceso de administrador",
    adminLogoutTitle: "Clic para cerrar sesión",
    adminBadge: "Admin",
    reply: "Responder",
    close: "Cerrar",
    replyAuthorPh: "Nombre de admin",
    replyDefaultAuthor: "Admin",
    replyPh: "Escribe una respuesta de admin...",
    replySubmit: "Enviar respuesta",
    replyCancel: "Cancelar",
    deleteTitle: "Eliminar",
    justNow: "Ahora mismo",
    deletedParent: "Este comentario fue eliminado.",
    noticeLabel: "Aviso",
    loadErr: "Error al cargar comentarios: ",
    msgPosted: "Comentario publicado.",
    msgPostFail: "Error al publicar: ",
    msgReplyPosted: "Respuesta publicada.",
    msgReplyFail: "Error al responder: ",
    msgDeleted: "Comentario eliminado.",
    msgDeleteFail: "Error al eliminar: ",
    msgAdminIn: "Sesión de admin iniciada.",
    msgAdminOut: "Sesión de admin cerrada.",
    msgAdminDeny: "Esta cuenta no está autorizada como admin.",
    msgAdminErr: "Error de acceso admin: ",
    msgAdminReq: "Se requiere permiso de admin.",
    confirmAdminDel: "¿Eliminar este comentario como administrador?",
    alertAdminProtected: "Los comentarios de admin no se pueden eliminar.",
    promptPw: "Ingresa la contraseña usada al publicar:",
    alertWrongPw: "Contraseña incorrecta.",
    errTooFast: "Envío demasiado rápido. Inténtalo de nuevo en un momento.",
    errNick: "El apodo debe tener entre 1 y 20 caracteres.",
    errPw: "La contraseña debe tener entre 4 y 20 caracteres.",
    errContent: "El comentario debe tener entre 2 y 500 caracteres.",
    errReplyLen: "La respuesta debe tener entre 2 y 500 caracteres.",
    errRepeat: "No se permiten caracteres repetidos en exceso.",
    errUrl: "Máximo 2 enlaces permitidos.",
    errCooldown: (s) => `Espera ${s}s antes de publicar de nuevo.`,
    errBurst: "Demasiados comentarios seguidos (máx. 3 cada 5 min).",
    errDaily: "Límite diario alcanzado (máx. 15 en 24h).",
    errDupLocal: "No puedes publicar el mismo comentario dos veces seguidas.",
    errDupRecent: "Ya existe un comentario reciente idéntico.",
    errInvalidTool: "Selecciona una herramienta válida."
  },
  fr: {
    pageTitle: "Tous les Commentaires",
    pageDesc: "Parcourez, recherchez et répondez aux avis sur tous les outils Mini Toolkit depuis une seule page.",
    docTitle: "Tous les Commentaires — Mini Toolkit",
    statTotal: "Total",
    statUnanswered: "Sans réponse",
    statTools: "Outils actifs",
    allTools: "Tous les outils",
    generalTool: "Général / Site",
    searchPh: "Rechercher commentaires, pseudos ou outils...",
    unansweredOnly: "Sans réponse uniquement",
    unansweredBadge: "En attente",
    composerToggle: "+ Laisser un commentaire",
    shownCount: (n) => `${n} fil${n > 1 ? "s" : ""}`,
    loading: "Chargement des commentaires...",
    empty: "Aucun commentaire correspondant.",
    nick: "Pseudo (requis)",
    pw: "Mot de passe 4~20 car. (suppression)",
    body: "Laissez un commentaire sans connexion. (Le spam est bloqué automatiquement)",
    submit: "Publier",
    submitting: "Publication...",
    waitSec: (s) => `Attendre ${s}s`,
    admin: "🔐 Admin",
    adminActive: "🛡️ Mode Admin (Déconnexion)",
    adminTitle: "Connexion administrateur",
    adminLogoutTitle: "Cliquer pour se déconnecter",
    adminBadge: "Admin",
    reply: "Répondre",
    close: "Fermer",
    replyAuthorPh: "Pseudo admin",
    replyDefaultAuthor: "Admin",
    replyPh: "Écrire une réponse admin...",
    replySubmit: "Envoyer",
    replyCancel: "Annuler",
    deleteTitle: "Supprimer",
    justNow: "À l'instant",
    deletedParent: "Ce commentaire a été supprimé.",
    noticeLabel: "Info",
    loadErr: "Échec du chargement : ",
    msgPosted: "Commentaire publié.",
    msgPostFail: "Échec de publication : ",
    msgReplyPosted: "Réponse publiée.",
    msgReplyFail: "Échec de la réponse : ",
    msgDeleted: "Commentaire supprimé.",
    msgDeleteFail: "Échec de suppression : ",
    msgAdminIn: "Connecté en mode administrateur.",
    msgAdminOut: "Déconnecté du mode administrateur.",
    msgAdminDeny: "Ce compte n'est pas administrateur.",
    msgAdminErr: "Échec de connexion admin : ",
    msgAdminReq: "Droits d'administrateur requis.",
    confirmAdminDel: "Supprimer ce commentaire en tant qu'administrateur ?",
    alertAdminProtected: "Les commentaires admin ne peuvent pas être supprimés.",
    promptPw: "Saisissez le mot de passe défini lors de la publication :",
    alertWrongPw: "Mot de passe incorrect.",
    errTooFast: "Envoi trop rapide. Veuillez réessayer.",
    errNick: "Le pseudo doit contenir 1 à 20 caractères.",
    errPw: "Le mot de passe doit contenir 4 à 20 caractères.",
    errContent: "Le commentaire doit contenir 2 à 500 caractères.",
    errReplyLen: "La réponse doit contenir 2 à 500 caractères.",
    errRepeat: "Répétition excessive de caractères interdite.",
    errUrl: "Maximum 2 liens autorisés.",
    errCooldown: (s) => `Patientez ${s}s avant de publier à nouveau.`,
    errBurst: "Trop de commentaires en peu de temps (max 3 en 5 min).",
    errDaily: "Limite quotidienne atteinte (max 15 en 24h).",
    errDupLocal: "Impossible de publier le même commentaire deux fois de suite.",
    errDupRecent: "Un commentaire récent identique existe déjà.",
    errInvalidTool: "Sélectionnez un outil valide."
  },
  ja: {
    pageTitle: "全コメント一覧",
    pageDesc: "すべての Mini Toolkit ツールに寄せられたコメント・フィードバックを一か所で閲覧・検索・返信できます。",
    docTitle: "全コメント一覧 — Mini Toolkit",
    statTotal: "総コメント",
    statUnanswered: "未返信",
    statTools: "対象ツール",
    allTools: "すべてのツール",
    generalTool: "サイト全般・自由意見",
    searchPh: "コメント内容・名前・ツール名で検索...",
    unansweredOnly: "未返信のみ表示",
    unansweredBadge: "返信待ち",
    composerToggle: "+ 新しいコメントを書く",
    shownCount: (n) => `${n} 件のスレッド`,
    loading: "コメントを読み込み中...",
    empty: "一致するコメントがありません。",
    nick: "ニックネーム（必須）",
    pw: "パスワード 4~20文字（削除用）",
    body: "ログイン不要でコメントできます。（スパムは自動ブロックされます）",
    submit: "コメント投稿",
    submitting: "投稿中...",
    waitSec: (s) => `${s}秒後に投稿可`,
    admin: "🔐 管理者",
    adminActive: "🛡️ 管理者モード（ログアウト）",
    adminTitle: "管理者ログイン",
    adminLogoutTitle: "クリックしてログアウト",
    adminBadge: "管理者",
    reply: "返信",
    close: "閉じる",
    replyAuthorPh: "管理者名",
    replyDefaultAuthor: "管理者",
    replyPh: "管理者からの返信を入力...",
    replySubmit: "返信を投稿",
    replyCancel: "キャンセル",
    deleteTitle: "削除",
    justNow: "たった今",
    deletedParent: "削除されたコメントです。",
    noticeLabel: "お知らせ",
    loadErr: "読み込みに失敗しました: ",
    msgPosted: "コメントを投稿しました。",
    msgPostFail: "投稿に失敗しました: ",
    msgReplyPosted: "管理者返信を投稿しました。",
    msgReplyFail: "返信に失敗しました: ",
    msgDeleted: "コメントを削除しました。",
    msgDeleteFail: "削除に失敗しました: ",
    msgAdminIn: "管理者モードでログインしました。",
    msgAdminOut: "管理者モードからログアウトしました。",
    msgAdminDeny: "登録された管理者アカウントではありません。",
    msgAdminErr: "管理者ログイン失敗: ",
    msgAdminReq: "管理者権限が必要です。",
    confirmAdminDel: "管理者権限でこのコメントを削除しますか？",
    alertAdminProtected: "管理者コメントは削除できません。",
    promptPw: "投稿時に設定したパスワードを入力してください:",
    alertWrongPw: "パスワードが一致しません。",
    errTooFast: "送信が早すぎます。少し待ってから再試行してください。",
    errNick: "ニックネームは1〜20文字で入力してください。",
    errPw: "パスワードは4〜20文字で入力してください。",
    errContent: "コメントは2〜500文字で入力してください。",
    errReplyLen: "返信は2〜500文字で入力してください。",
    errRepeat: "同じ文字の過度な繰り返しは投稿できません。",
    errUrl: "リンクは最大2件まで含められます。",
    errCooldown: (s) => `連続投稿防止のため、${s}秒後にお試しください。`,
    errBurst: "短時間の投稿が多すぎます（5分間で最大3件）。",
    errDaily: "1日の投稿上限（24時間で15件）に達しました。",
    errDupLocal: "直前と同じ内容のコメントは連続投稿できません。",
    errDupRecent: "同じ内容のコメントが直近に既に存在します。",
    errInvalidTool: "有効なツールを選択してください。"
  },
  pt: {
    pageTitle: "Todos os Comentários",
    pageDesc: "Veja, pesquise e responda comentários de todas as ferramentas do Mini Toolkit em um só lugar.",
    docTitle: "Todos os Comentários — Mini Toolkit",
    statTotal: "Total",
    statUnanswered: "Sem resposta",
    statTools: "Ferramentas",
    allTools: "Todas as ferramentas",
    generalTool: "Geral / Site",
    searchPh: "Buscar comentários, apelidos ou ferramentas...",
    unansweredOnly: "Somente sem resposta",
    unansweredBadge: "Pendente",
    composerToggle: "+ Escrever comentário",
    shownCount: (n) => `${n} tópico${n === 1 ? "" : "s"}`,
    loading: "Carregando comentários...",
    empty: "Nenhum comentário encontrado.",
    nick: "Apelido (obrigatório)",
    pw: "Senha 4~20 car. (para excluir)",
    body: "Comente sem precisar fazer login. (Spam é bloqueado automaticamente)",
    submit: "Enviar Comentário",
    submitting: "Enviando...",
    waitSec: (s) => `Aguarde ${s}s`,
    admin: "🔐 Admin",
    adminActive: "🛡️ Modo Admin (Sair)",
    adminTitle: "Login de Administrador",
    adminLogoutTitle: "Clique para sair",
    adminBadge: "Admin",
    reply: "Responder",
    close: "Fechar",
    replyAuthorPh: "Nome do admin",
    replyDefaultAuthor: "Admin",
    replyPh: "Escreva uma resposta de admin...",
    replySubmit: "Enviar resposta",
    replyCancel: "Cancelar",
    deleteTitle: "Excluir",
    justNow: "Agora",
    deletedParent: "Este comentário foi excluído.",
    noticeLabel: "Aviso",
    loadErr: "Falha ao carregar: ",
    msgPosted: "Comentário enviado.",
    msgPostFail: "Falha ao enviar: ",
    msgReplyPosted: "Resposta publicada.",
    msgReplyFail: "Falha ao responder: ",
    msgDeleted: "Comentário excluído.",
    msgDeleteFail: "Falha ao excluir: ",
    msgAdminIn: "Conectado no modo administrador.",
    msgAdminOut: "Desconectado do modo administrador.",
    msgAdminDeny: "Esta conta não é administradora.",
    msgAdminErr: "Erro no login admin: ",
    msgAdminReq: "Permissão de administrador necessária.",
    confirmAdminDel: "Excluir este comentário como administrador?",
    alertAdminProtected: "Comentários de admin não podem ser excluídos.",
    promptPw: "Digite a senha usada ao enviar o comentário:",
    alertWrongPw: "Senha incorreta.",
    errTooFast: "Enviado rápido demais. Tente novamente em instantes.",
    errNick: "O apelido deve ter entre 1 e 20 caracteres.",
    errPw: "A senha deve ter entre 4 e 20 caracteres.",
    errContent: "O comentário deve ter entre 2 e 500 caracteres.",
    errReplyLen: "A resposta deve ter entre 2 e 500 caracteres.",
    errRepeat: "Repetição excessiva de caracteres não é permitida.",
    errUrl: "Máximo de 2 links permitidos.",
    errCooldown: (s) => `Aguarde ${s}s para comentar novamente.`,
    errBurst: "Muitos comentários seguidos (máx. 3 em 5 min).",
    errDaily: "Limite diário atingido (máx. 15 em 24h).",
    errDupLocal: "Não é possível enviar o mesmo comentário duas vezes seguidas.",
    errDupRecent: "Já existe um comentário recente idêntico.",
    errInvalidTool: "Selecione uma ferramenta válida."
  },
  de: {
    pageTitle: "Alle Kommentare",
    pageDesc: "Durchsuchen, filtern und beantworten Sie Feedback zu allen Mini Toolkit Tools an einem zentralen Ort.",
    docTitle: "Alle Kommentare — Mini Toolkit",
    statTotal: "Kommentare",
    statUnanswered: "Unbeantwortet",
    statTools: "Aktive Tools",
    allTools: "Alle Tools",
    generalTool: "Allgemein / Website",
    searchPh: "Kommentare, Namen oder Tools durchsuchen...",
    unansweredOnly: "Nur unbeantwortete",
    unansweredBadge: "Offen",
    composerToggle: "+ Neuen Kommentar schreiben",
    shownCount: (n) => `${n} Thread${n === 1 ? "" : "s"}`,
    loading: "Kommentare werden geladen...",
    empty: "Keine passenden Kommentare gefunden.",
    nick: "Spitzname (erforderlich)",
    pw: "Passwort 4~20 Zeichen (zum Löschen)",
    body: "Kommentieren Sie ohne Anmeldung. (Spam wird automatisch blockiert)",
    submit: "Kommentar senden",
    submitting: "Senden...",
    waitSec: (s) => `${s}s warten`,
    admin: "🔐 Admin",
    adminActive: "🛡️ Admin-Modus (Abmelden)",
    adminTitle: "Admin-Anmeldung",
    adminLogoutTitle: "Zum Abmelden klicken",
    adminBadge: "Admin",
    reply: "Antworten",
    close: "Schließen",
    replyAuthorPh: "Admin-Name",
    replyDefaultAuthor: "Admin",
    replyPh: "Admin-Antwort eingeben...",
    replySubmit: "Antwort senden",
    replyCancel: "Abbrechen",
    deleteTitle: "Löschen",
    justNow: "Gerade eben",
    deletedParent: "Dieser Kommentar wurde gelöscht.",
    noticeLabel: "Hinweis",
    loadErr: "Laden fehlgeschlagen: ",
    msgPosted: "Kommentar gesendet.",
    msgPostFail: "Senden fehlgeschlagen: ",
    msgReplyPosted: "Admin-Antwort gesendet.",
    msgReplyFail: "Antwort fehlgeschlagen: ",
    msgDeleted: "Kommentar gelöscht.",
    msgDeleteFail: "Löschen fehlgeschlagen: ",
    msgAdminIn: "Als Admin angemeldet.",
    msgAdminOut: "Aus dem Admin-Modus abgemeldet.",
    msgAdminDeny: "Dieses Konto ist kein registrierter Admin.",
    msgAdminErr: "Admin-Anmeldung fehlgeschlagen: ",
    msgAdminReq: "Admin-Rechte erforderlich.",
    confirmAdminDel: "Diesen Kommentar als Admin löschen?",
    alertAdminProtected: "Admin-Kommentare können nicht gelöscht werden.",
    promptPw: "Passwort eingeben, das beim Erstellen gesetzt wurde:",
    alertWrongPw: "Falsches Passwort.",
    errTooFast: "Zu schnell gesendet. Bitte kurz warten.",
    errNick: "Spitzname muss 1–20 Zeichen lang sein.",
    errPw: "Passwort muss 4–20 Zeichen lang sein.",
    errContent: "Kommentar muss 2–500 Zeichen lang sein.",
    errReplyLen: "Antwort muss 2–500 Zeichen lang sein.",
    errRepeat: "Übermäßige Zeichenwiederholung nicht erlaubt.",
    errUrl: "Maximal 2 Links erlaubt.",
    errCooldown: (s) => `Bitte ${s}s warten vor dem nächsten Kommentar.`,
    errBurst: "Zu viele Kommentare in kurzer Zeit (max. 3 in 5 Min.).",
    errDaily: "Tageslimit erreicht (max. 15 in 24 Std.).",
    errDupLocal: "Derselbe Kommentar kann nicht zweimal hintereinander gesendet werden.",
    errDupRecent: "Ein identischer aktueller Kommentar existiert bereits.",
    errInvalidTool: "Bitte ein gültiges Tool wählen."
  }
};

function getLang() {
  return window.MiniToolkitI18n ? window.MiniToolkitI18n.getLang() : "en";
}

function getDict() {
  return HUB_I18N[getLang()] || HUB_I18N.en;
}

function getLocale() {
  const map = {
    en: "en-US",
    ko: "ko-KR",
    zh: "zh-CN",
    hi: "hi-IN",
    es: "es-ES",
    fr: "fr-FR",
    ja: "ja-JP",
    pt: "pt-BR",
    de: "de-DE"
  };
  return map[getLang()] || "en-US";
}

function isAllowedAdminEmail(email) {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return ADMIN_EMAILS.some((item) => item.trim().toLowerCase() === normalized);
}

function sanitizeText(str) {
  if (!str) return "";
  return str
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim();
}

function normalizeForDuplicate(str) {
  return sanitizeText(str).replace(/\s+/g, "").toLowerCase();
}

function generateSalt(byteLength = 8) {
  const bytes = new Uint8Array(byteLength);
  if (window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < byteLength; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function sha256Hex(text) {
  if (window.crypto?.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

async function hashPassword(password, existingSalt = null) {
  const salt = existingSalt || generateSalt();
  const hex = await sha256Hex(`${salt}:${password}`);
  return `sha256:${salt}:${hex}`;
}

async function verifyPassword(inputPw, storedPw) {
  if (!storedPw) return false;
  if (typeof storedPw === "string" && storedPw.startsWith("sha256:")) {
    const parts = storedPw.split(":");
    if (parts.length !== 3) return false;
    const [, salt] = parts;
    const expected = await hashPassword(inputPw, salt);
    return expected === storedPw;
  }
  return storedPw === inputPw;
}

let memoryGuardState = { timestamps: [], lastNormalizedContent: "" };

function loadGuardState() {
  const now = Date.now();
  const prune = (state) => ({
    timestamps: (Array.isArray(state.timestamps) ? state.timestamps : [])
      .filter((ts) => typeof ts === "number" && now - ts < GUARD_CONFIG.dailyWindowMs),
    lastNormalizedContent: typeof state.lastNormalizedContent === "string" ? state.lastNormalizedContent : ""
  });
  try {
    const raw = localStorage.getItem(GUARD_CONFIG.storageKey);
    if (!raw) return prune(memoryGuardState);
    const parsed = prune(JSON.parse(raw));
    memoryGuardState = parsed;
    return parsed;
  } catch {
    return prune(memoryGuardState);
  }
}

function saveGuardState(state) {
  const cleaned = {
    timestamps: state.timestamps.filter((ts) => Date.now() - ts < GUARD_CONFIG.dailyWindowMs),
    lastNormalizedContent: state.lastNormalizedContent || ""
  };
  memoryGuardState = cleaned;
  try {
    localStorage.setItem(GUARD_CONFIG.storageKey, JSON.stringify(cleaned));
  } catch {}
}

function validateSubmission({ author, password, content, honeypot, formInitAt, recentDocs, bypassRateLimit }) {
  const d = getDict();
  if (honeypot.length > 0) return { ok: false, silent: true };
  if (!bypassRateLimit && Date.now() - formInitAt < GUARD_CONFIG.minFillTimeMs) {
    return { ok: false, reason: d.errTooFast };
  }
  if (!author || author.length > GUARD_CONFIG.maxAuthorLen) {
    return { ok: false, reason: d.errNick };
  }
  if (password.length < GUARD_CONFIG.minPasswordLen || password.length > GUARD_CONFIG.maxPasswordLen) {
    return { ok: false, reason: d.errPw };
  }
  if (content.length < GUARD_CONFIG.minContentLen || content.length > GUARD_CONFIG.maxContentLen) {
    return { ok: false, reason: d.errContent };
  }
  if (bypassRateLimit) return { ok: true };

  if (/(.)\1{9,}/.test(content)) return { ok: false, reason: d.errRepeat };
  const urlMatches = content.match(/(https?:\/\/|www\.)/gi);
  if (urlMatches && urlMatches.length > GUARD_CONFIG.maxUrlCount) {
    return { ok: false, reason: d.errUrl };
  }

  const now = Date.now();
  const guard = loadGuardState();
  const lastTs = guard.timestamps[guard.timestamps.length - 1] || 0;
  if (lastTs && now - lastTs < GUARD_CONFIG.cooldownMs) {
    const waitSec = Math.ceil((GUARD_CONFIG.cooldownMs - (now - lastTs)) / 1000);
    return { ok: false, reason: d.errCooldown(waitSec), cooldownUntil: lastTs + GUARD_CONFIG.cooldownMs };
  }
  const burstCount = guard.timestamps.filter((ts) => now - ts < GUARD_CONFIG.burstWindowMs).length;
  if (burstCount >= GUARD_CONFIG.burstMaxCount) {
    return { ok: false, reason: d.errBurst };
  }
  if (guard.timestamps.length >= GUARD_CONFIG.dailyMaxCount) {
    return { ok: false, reason: d.errDaily };
  }

  const normalized = normalizeForDuplicate(content);
  if (guard.lastNormalizedContent && guard.lastNormalizedContent === normalized) {
    return { ok: false, reason: d.errDupLocal };
  }
  const hasRecentDuplicate = recentDocs.some((docSnap) => {
    const docData = docSnap.data();
    const createdMs = docData.createdAt?.toMillis?.() || 0;
    return now - createdMs < GUARD_CONFIG.burstWindowMs && normalizeForDuplicate(docData.content || "") === normalized;
  });
  if (hasRecentDuplicate) {
    return { ok: false, reason: d.errDupRecent };
  }
  return { ok: true };
}

function buildToolLookup() {
  const tools = Array.isArray(window.MINI_TOOLKIT_TOOLS) ? window.MINI_TOOLKIT_TOOLS : [];
  const byAnyKey = new Map();
  const list = [];

  tools.forEach((tool) => {
    const toolKey = tool.folder === "barcodeGen" ? "barcodeGen" : tool.id;
    const entry = { toolKey, folder: tool.folder, tool };
    byAnyKey.set(tool.id, entry);
    byAnyKey.set(tool.folder, entry);
    byAnyKey.set(toolKey, entry);
    list.push(entry);
  });

  return { byAnyKey, list };
}

function initHub() {
  const { byAnyKey, list: toolEntries } = buildToolLookup();

  const titleEl = document.getElementById("ch-title");
  const descEl = document.getElementById("ch-desc");
  const statTotalEl = document.getElementById("ch-stat-total");
  const statUnansweredEl = document.getElementById("ch-stat-unanswered");
  const statToolsEl = document.getElementById("ch-stat-tools");
  const lblTotalEl = document.getElementById("ch-lbl-total");
  const lblUnansweredEl = document.getElementById("ch-lbl-unanswered");
  const lblToolsEl = document.getElementById("ch-lbl-tools");
  const toolFilterEl = document.getElementById("ch-tool-filter");
  const searchEl = document.getElementById("ch-search");
  const unansweredOnlyEl = document.getElementById("ch-unanswered-only");
  const unansweredLabelEl = document.getElementById("ch-unanswered-label");
  const adminBtnEl = document.getElementById("ch-admin-btn");
  const composerToggleEl = document.getElementById("ch-composer-toggle");
  const formEl = document.getElementById("ch-form");
  const hpEl = document.getElementById("ch-hp");
  const postToolEl = document.getElementById("ch-post-tool");
  const authorEl = document.getElementById("ch-author");
  const pwEl = document.getElementById("ch-pw");
  const contentEl = document.getElementById("ch-content");
  const submitEl = document.getElementById("ch-submit");
  const noticeEl = document.getElementById("ch-notice");
  const charCountEl = document.getElementById("ch-char-count");
  const shownCountEl = document.getElementById("ch-shown-count");
  const listEl = document.getElementById("ch-list");

  const app = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
  const db = getFirestore(app);
  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();

  const formInitAt = Date.now();
  let latestDocs = [];
  let hasLoadedSnapshot = false;
  let isAdmin = false;
  let activeReplyParentId = null;
  let cooldownTimerId = null;
  let selectedFilter = "ALL";
  let selectedPostTool = "general";

  function canonicalToolKey(rawTool) {
    if (!rawTool) return "general";
    const entry = byAnyKey.get(rawTool);
    return entry ? entry.toolKey : String(rawTool);
  }

  function getToolDisplayName(rawTool) {
    const d = getDict();
    const key = canonicalToolKey(rawTool);
    if (key === "general") return d.generalTool;
    const entry = byAnyKey.get(key);
    if (!entry) return key;
    const lang = getLang();
    const loc = entry.tool.i18n[lang] || entry.tool.i18n.en;
    return (loc && loc.name) || entry.tool.i18n.en.name;
  }

  function getToolHref(rawTool) {
    const key = canonicalToolKey(rawTool);
    if (key === "general") return null;
    const entry = byAnyKey.get(key);
    if (!entry) return null;
    const suffix = window.location.protocol === "file:" ? "/index.html#comments" : "/#comments";
    return `../${entry.folder}${suffix}`;
  }

  function showNotice(msg, type = "error") {
    noticeEl.textContent = msg;
    noticeEl.className = `comment-notice ${msg ? `is-${type}` : ""}`;
  }

  function updateCharCount() {
    const len = sanitizeText(contentEl.value).length;
    charCountEl.textContent = `${len} / ${GUARD_CONFIG.maxContentLen}`;
  }

  function startCooldown(untilMs) {
    if (cooldownTimerId) {
      clearInterval(cooldownTimerId);
      cooldownTimerId = null;
    }
    const tick = () => {
      const remainSec = Math.ceil((untilMs - Date.now()) / 1000);
      if (remainSec <= 0) {
        clearInterval(cooldownTimerId);
        cooldownTimerId = null;
        submitEl.disabled = false;
        submitEl.textContent = getDict().submit;
        return;
      }
      submitEl.disabled = true;
      submitEl.textContent = getDict().waitSec(remainSec);
    };
    tick();
    cooldownTimerId = setInterval(tick, 500);
  }

  function buildThreads() {
    const rootDocs = [];
    const repliesByParent = new Map();

    latestDocs.forEach((docSnap) => {
      const data = docSnap.data();
      if (data.parentId) {
        const arr = repliesByParent.get(data.parentId) || [];
        arr.push(docSnap);
        repliesByParent.set(data.parentId, arr);
      } else {
        rootDocs.push(docSnap);
      }
    });

    const seenParents = new Set();
    const threads = [];

    rootDocs.forEach((docSnap) => {
      seenParents.add(docSnap.id);
      const data = docSnap.data();
      const replies = (repliesByParent.get(docSnap.id) || []).slice().sort((a, b) => {
        return (a.data().createdAt?.toMillis?.() || 0) - (b.data().createdAt?.toMillis?.() || 0);
      });
      const hasAdminReply = replies.some((r) => Boolean(r.data().isAdmin));
      const needsReply = !data.isAdmin && !hasAdminReply;
      threads.push({
        id: docSnap.id,
        data,
        toolKey: canonicalToolKey(data.tool),
        replies,
        needsReply,
        createdMs: data.createdAt?.toMillis?.() || 0
      });
    });

    repliesByParent.forEach((replies, parentId) => {
      if (seenParents.has(parentId)) return;
      const sorted = replies.slice().sort((a, b) => {
        return (a.data().createdAt?.toMillis?.() || 0) - (b.data().createdAt?.toMillis?.() || 0);
      });
      const sampleTool = sorted[0]?.data()?.tool || "general";
      threads.push({
        id: parentId,
        data: null,
        toolKey: canonicalToolKey(sampleTool),
        replies: sorted,
        needsReply: false,
        createdMs: sorted[0]?.data()?.createdAt?.toMillis?.() || 0
      });
    });

    threads.sort((a, b) => b.createdMs - a.createdMs);
    return threads;
  }

  function refreshSelectOptions() {
    const d = getDict();
    const countsByTool = new Map();
    latestDocs.forEach((docSnap) => {
      const k = canonicalToolKey(docSnap.data().tool);
      countsByTool.set(k, (countsByTool.get(k) || 0) + 1);
    });

    const prevFilter = selectedFilter;
    toolFilterEl.innerHTML = "";

    const allOpt = document.createElement("option");
    allOpt.value = "ALL";
    allOpt.textContent = `${d.allTools} (${latestDocs.length})`;
    toolFilterEl.appendChild(allOpt);

    const genCount = countsByTool.get("general") || 0;
    const genOpt = document.createElement("option");
    genOpt.value = "general";
    genOpt.textContent = genCount > 0 ? `${d.generalTool} (${genCount})` : d.generalTool;
    toolFilterEl.appendChild(genOpt);

    const knownKeys = new Set(["general"]);
    const withCounts = [];
    const withoutCounts = [];

    toolEntries.forEach((entry) => {
      knownKeys.add(entry.toolKey);
      const count = countsByTool.get(entry.toolKey) || 0;
      if (count > 0) withCounts.push({ key: entry.toolKey, count });
      else withoutCounts.push({ key: entry.toolKey, count: 0 });
    });

    countsByTool.forEach((count, key) => {
      if (!knownKeys.has(key)) withCounts.push({ key, count });
    });

    withCounts.sort((a, b) => b.count - a.count);

    withCounts.forEach(({ key, count }) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${getToolDisplayName(key)} (${count})`;
      toolFilterEl.appendChild(opt);
    });

    withoutCounts.forEach(({ key }) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = getToolDisplayName(key);
      toolFilterEl.appendChild(opt);
    });

    if ([...toolFilterEl.options].some((o) => o.value === prevFilter)) {
      toolFilterEl.value = prevFilter;
    } else {
      selectedFilter = "ALL";
      toolFilterEl.value = "ALL";
    }

    const prevPost = selectedPostTool;
    postToolEl.innerHTML = "";
    const pGen = document.createElement("option");
    pGen.value = "general";
    pGen.textContent = d.generalTool;
    postToolEl.appendChild(pGen);

    toolEntries.forEach((entry) => {
      const opt = document.createElement("option");
      opt.value = entry.toolKey;
      opt.textContent = getToolDisplayName(entry.toolKey);
      postToolEl.appendChild(opt);
    });

    if ([...postToolEl.options].some((o) => o.value === prevPost)) {
      postToolEl.value = prevPost;
    } else {
      selectedPostTool = "general";
      postToolEl.value = "general";
    }
  }

  function updateAdminButton() {
    const d = getDict();
    if (isAdmin) {
      adminBtnEl.textContent = d.adminActive;
      adminBtnEl.classList.add("is-active");
      adminBtnEl.title = d.adminLogoutTitle;
    } else {
      adminBtnEl.textContent = d.admin;
      adminBtnEl.classList.remove("is-active");
      adminBtnEl.title = d.adminTitle;
    }
  }

  function applyTexts() {
    const d = getDict();
    document.title = d.docTitle;
    titleEl.textContent = d.pageTitle;
    descEl.textContent = d.pageDesc;
    lblTotalEl.textContent = d.statTotal;
    lblUnansweredEl.textContent = d.statUnanswered;
    lblToolsEl.textContent = d.statTools;
    searchEl.placeholder = d.searchPh;
    unansweredLabelEl.textContent = d.unansweredOnly;
    composerToggleEl.textContent = d.composerToggle;
    authorEl.placeholder = d.nick;
    pwEl.placeholder = d.pw;
    contentEl.placeholder = d.body;
    if (!submitEl.disabled) submitEl.textContent = d.submit;
    updateAdminButton();
    refreshSelectOptions();
  }

  function formatDate(createdAt) {
    if (!createdAt) return getDict().justNow;
    return new Date(createdAt.toDate()).toLocaleString(getLocale(), {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function createCommentNode({ docId, data, toolKey, needsReply = false, isReply = false, rootParentId = null }) {
    const d = getDict();
    const item = document.createElement("div");
    item.className = isReply ? "comment-reply-item" : "comment-item";

    const header = document.createElement("div");
    header.className = "comment-item-header ch-item-header";

    if (!isReply) {
      const href = getToolHref(toolKey);
      const badge = document.createElement(href ? "a" : "span");
      badge.className = `ch-tool-badge${href ? "" : " is-general"}`;
      badge.textContent = href ? `${getToolDisplayName(toolKey)} ↗` : getToolDisplayName(toolKey);
      if (href) badge.href = href;
      header.appendChild(badge);
    }

    const authorSpan = document.createElement("span");
    authorSpan.className = "comment-author";
    authorSpan.textContent = data ? (data.author || "Anonymous") : d.noticeLabel;
    header.appendChild(authorSpan);

    if (data?.isAdmin) {
      const adminBadge = document.createElement("span");
      adminBadge.className = "comment-admin-badge";
      adminBadge.textContent = d.adminBadge;
      header.appendChild(adminBadge);
    }

    if (!isReply && needsReply) {
      const waitBadge = document.createElement("span");
      waitBadge.className = "ch-unanswered-badge";
      waitBadge.textContent = d.unansweredBadge;
      header.appendChild(waitBadge);
    }

    const dateSpan = document.createElement("span");
    dateSpan.className = "comment-date";
    dateSpan.textContent = data ? formatDate(data.createdAt) : "";
    header.appendChild(dateSpan);

    const actions = document.createElement("div");
    actions.className = "ch-item-actions";

    if (isAdmin && docId) {
      const targetParentId = rootParentId || docId;
      const replyBtn = document.createElement("button");
      replyBtn.type = "button";
      replyBtn.className = "btn-reply";
      replyBtn.textContent = activeReplyParentId === targetParentId && !isReply ? d.close : d.reply;
      replyBtn.addEventListener("click", () => {
        activeReplyParentId = activeReplyParentId === targetParentId && !isReply ? null : targetParentId;
        renderFeed();
      });
      actions.appendChild(replyBtn);
    }

    if (docId && data) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-del";
      delBtn.title = d.deleteTitle;
      delBtn.textContent = "✕";
      delBtn.addEventListener("click", () => handleDelete(docId, data));
      actions.appendChild(delBtn);
    }

    if (actions.childElementCount > 0) header.appendChild(actions);

    const bodyEl = document.createElement("div");
    bodyEl.className = "comment-item-content";
    bodyEl.textContent = data ? (data.content || "") : d.deletedParent;

    item.append(header, bodyEl);
    return item;
  }

  function createReplyForm(parentId, parentRawTool) {
    const d = getDict();
    const form = document.createElement("form");
    form.className = "reply-form";
    form.noValidate = true;

    const row = document.createElement("div");
    row.className = "reply-form-row";

    const nickInput = document.createElement("input");
    nickInput.type = "text";
    nickInput.className = "text-input reply-author-input";
    nickInput.value = d.replyDefaultAuthor;
    nickInput.maxLength = GUARD_CONFIG.maxAuthorLen;
    nickInput.placeholder = d.replyAuthorPh;
    nickInput.required = true;

    const submitReplyBtn = document.createElement("button");
    submitReplyBtn.type = "submit";
    submitReplyBtn.className = "btn btn-primary btn-sm";
    submitReplyBtn.textContent = d.replySubmit;

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-sm btn-cancel";
    cancelBtn.textContent = d.replyCancel;
    cancelBtn.addEventListener("click", () => {
      activeReplyParentId = null;
      renderFeed();
    });

    row.append(nickInput, submitReplyBtn, cancelBtn);

    const textarea = document.createElement("textarea");
    textarea.className = "text-input reply-textarea";
    textarea.rows = 2;
    textarea.maxLength = GUARD_CONFIG.maxContentLen;
    textarea.placeholder = d.replyPh;
    textarea.required = true;

    const replyNotice = document.createElement("div");
    replyNotice.className = "comment-notice";

    form.append(row, textarea, replyNotice);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const curDict = getDict();
      if (!isAdmin) {
        replyNotice.textContent = curDict.msgAdminReq;
        replyNotice.className = "comment-notice is-error";
        return;
      }

      const author = sanitizeText(nickInput.value) || curDict.replyDefaultAuthor;
      const content = sanitizeText(textarea.value);
      if (content.length < GUARD_CONFIG.minContentLen || content.length > GUARD_CONFIG.maxContentLen) {
        replyNotice.textContent = curDict.errReplyLen;
        replyNotice.className = "comment-notice is-error";
        return;
      }

      submitReplyBtn.disabled = true;
      submitReplyBtn.textContent = curDict.submitting;

      try {
        await addDoc(collection(db, "comments"), {
          tool: parentRawTool || "general",
          parentId,
          isAdmin: true,
          adminUid: auth.currentUser?.uid || "",
          author,
          password: "",
          content,
          createdAt: serverTimestamp()
        });
        activeReplyParentId = null;
        showNotice(curDict.msgReplyPosted, "info");
      } catch (err) {
        replyNotice.textContent = curDict.msgReplyFail + err.message;
        replyNotice.className = "comment-notice is-error";
        submitReplyBtn.disabled = false;
        submitReplyBtn.textContent = curDict.replySubmit;
      }
    });

    requestAnimationFrame(() => textarea.focus());
    return form;
  }

  async function handleDelete(docId, data) {
    const d = getDict();
    if (isAdmin) {
      if (!confirm(d.confirmAdminDel)) return;
      try {
        await deleteDoc(doc(db, "comments", docId));
        showNotice(d.msgDeleted, "info");
      } catch (err) {
        alert(d.msgDeleteFail + err.message);
      }
      return;
    }

    if (data.isAdmin) {
      alert(d.alertAdminProtected);
      return;
    }

    const inputPw = prompt(d.promptPw);
    if (!inputPw) return;
    const matched = await verifyPassword(inputPw.trim(), data.password);
    if (!matched) {
      alert(d.alertWrongPw);
      return;
    }

    try {
      await deleteDoc(doc(db, "comments", docId));
      showNotice(d.msgDeleted, "info");
    } catch (err) {
      alert(d.msgDeleteFail + err.message);
    }
  }

  function renderFeed() {
    const d = getDict();
    if (!hasLoadedSnapshot) {
      shownCountEl.textContent = d.loading;
      return;
    }

    const allThreads = buildThreads();
    const totalCount = latestDocs.length;
    const unansweredCount = allThreads.filter((t) => t.needsReply).length;
    const activeToolKeys = new Set(allThreads.map((t) => t.toolKey));

    statTotalEl.textContent = String(totalCount);
    statUnansweredEl.textContent = String(unansweredCount);
    statToolsEl.textContent = String(activeToolKeys.size);

    const queryText = searchEl.value.trim().toLowerCase();
    const onlyUnanswered = unansweredOnlyEl.checked;

    const filtered = allThreads.filter((thread) => {
      if (selectedFilter !== "ALL" && thread.toolKey !== selectedFilter) return false;
      if (onlyUnanswered && !thread.needsReply) return false;
      if (queryText) {
        const toolName = getToolDisplayName(thread.toolKey).toLowerCase();
        const rootText = thread.data ? `${thread.data.author || ""} ${thread.data.content || ""}`.toLowerCase() : "";
        const repliesText = thread.replies.map((r) => `${r.data().author || ""} ${r.data().content || ""}`).join(" ").toLowerCase();
        if (!toolName.includes(queryText) && !thread.toolKey.toLowerCase().includes(queryText) && !rootText.includes(queryText) && !repliesText.includes(queryText)) {
          return false;
        }
      }
      return true;
    });

    shownCountEl.textContent = d.shownCount(filtered.length);
    listEl.innerHTML = "";

    if (filtered.length === 0) {
      const emptyEl = document.createElement("div");
      emptyEl.className = "comment-empty";
      emptyEl.textContent = d.empty;
      listEl.appendChild(emptyEl);
      return;
    }

    filtered.forEach((thread) => {
      const rawToolForReply = thread.data?.tool || thread.replies[0]?.data()?.tool || thread.toolKey;
      const item = createCommentNode({
        docId: thread.data ? thread.id : null,
        data: thread.data,
        toolKey: thread.toolKey,
        needsReply: thread.needsReply
      });

      if (thread.replies.length > 0) {
        const repliesWrap = document.createElement("div");
        repliesWrap.className = "comment-replies";
        thread.replies.forEach((replySnap) => {
          repliesWrap.appendChild(
            createCommentNode({
              docId: replySnap.id,
              data: replySnap.data(),
              toolKey: thread.toolKey,
              isReply: true,
              rootParentId: thread.id
            })
          );
        });
        item.appendChild(repliesWrap);
      }

      if (isAdmin && activeReplyParentId === thread.id) {
        item.appendChild(createReplyForm(thread.id, rawToolForReply));
      }

      listEl.appendChild(item);
    });
  }

  contentEl.addEventListener("input", () => {
    updateCharCount();
    if (noticeEl.classList.contains("is-error")) showNotice("");
  });

  toolFilterEl.addEventListener("change", () => {
    selectedFilter = toolFilterEl.value;
    renderFeed();
  });

  postToolEl.addEventListener("change", () => {
    selectedPostTool = postToolEl.value;
  });

  searchEl.addEventListener("input", renderFeed);
  unansweredOnlyEl.addEventListener("change", renderFeed);

  adminBtnEl.addEventListener("click", async () => {
    const d = getDict();
    if (isAdmin) {
      await signOut(auth);
      activeReplyParentId = null;
      showNotice(d.msgAdminOut, "info");
      return;
    }
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isAllowedAdminEmail(result.user?.email)) {
        await signOut(auth);
        showNotice(d.msgAdminDeny, "error");
      } else {
        showNotice(d.msgAdminIn, "info");
      }
    } catch (err) {
      if (err.code !== "auth/popup-closed-by-user") {
        showNotice(d.msgAdminErr + err.message, "error");
      }
    }
  });

  formEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = getDict();
    showNotice("");

    const targetTool = postToolEl.value || "general";
    if (!/^[a-zA-Z0-9_-]{1,64}$/.test(targetTool)) {
      showNotice(d.errInvalidTool, "error");
      return;
    }

    const author = sanitizeText(authorEl.value);
    const password = pwEl.value.trim();
    const content = sanitizeText(contentEl.value);
    const honeypot = hpEl.value.trim();

    const check = validateSubmission({
      author,
      password,
      content,
      honeypot,
      formInitAt,
      recentDocs: latestDocs,
      bypassRateLimit: isAdmin
    });

    if (!check.ok) {
      if (check.silent) {
        contentEl.value = "";
        updateCharCount();
        return;
      }
      showNotice(check.reason, "error");
      if (check.cooldownUntil) startCooldown(check.cooldownUntil);
      return;
    }

    submitEl.disabled = true;
    submitEl.textContent = d.submitting;

    try {
      const hashedPassword = await hashPassword(password);
      await addDoc(collection(db, "comments"), {
        tool: targetTool,
        parentId: null,
        isAdmin: false,
        author,
        password: hashedPassword,
        content,
        createdAt: serverTimestamp()
      });

      const now = Date.now();
      if (!isAdmin) {
        const guard = loadGuardState();
        guard.timestamps.push(now);
        guard.lastNormalizedContent = normalizeForDuplicate(content);
        saveGuardState(guard);
      }

      contentEl.value = "";
      pwEl.value = "";
      updateCharCount();
      showNotice(d.msgPosted, "info");

      if (!isAdmin) {
        startCooldown(now + GUARD_CONFIG.cooldownMs);
      } else {
        submitEl.disabled = false;
        submitEl.textContent = d.submit;
      }
    } catch (err) {
      showNotice(d.msgPostFail + err.message, "error");
      submitEl.disabled = false;
      submitEl.textContent = d.submit;
    }
  });

  const initialGuard = loadGuardState();
  const lastTs = initialGuard.timestamps[initialGuard.timestamps.length - 1] || 0;
  if (lastTs && Date.now() - lastTs < GUARD_CONFIG.cooldownMs) {
    startCooldown(lastTs + GUARD_CONFIG.cooldownMs);
  }

  onAuthStateChanged(auth, async (user) => {
    if (user && !isAllowedAdminEmail(user.email)) {
      await signOut(auth);
      isAdmin = false;
    } else {
      isAdmin = Boolean(user && isAllowedAdminEmail(user.email));
    }
    if (!isAdmin) activeReplyParentId = null;
    updateAdminButton();
    if (hasLoadedSnapshot) renderFeed();
  });

  onSnapshot(
    collection(db, "comments"),
    (snapshot) => {
      latestDocs = snapshot.docs;
      hasLoadedSnapshot = true;
      refreshSelectOptions();
      renderFeed();
    },
    (err) => {
      const d = getDict();
      shownCountEl.textContent = d.shownCount(0);
      listEl.innerHTML = "";
      const errEl = document.createElement("div");
      errEl.className = "comment-error";
      errEl.textContent = d.loadErr + err.message;
      listEl.appendChild(errEl);
    }
  );

  applyTexts();
  window.addEventListener("mini-toolkit-lang-change", () => {
    applyTexts();
    renderFeed();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHub);
} else {
  initHub();
}

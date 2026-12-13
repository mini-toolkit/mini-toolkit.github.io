(function () {
  "use strict";

  const I18N = {
    en: {
      bookmarkletName: "Copy Table",
      installLabel: "How to install:",
      installHint: "Drag the blue button on the left to your browser's bookmarks bar (Ctrl+Shift+B / Cmd+Shift+B).",
      formatLabel: "Copy Format",
      fmtTsv: "TSV (Plain Data Only — Excel / Sheets)",
      fmtCsv: "CSV (Comma-Separated)",
      fmtMd: "Markdown Table",
      skipHeaderLabel: "Exclude header rows (copy data only)",
      btnTest: "Test on This Page Now",
      btnCopyCode: "Copy Bookmarklet Code",
      codeSummary: "View bookmarklet code for manual setup (when drag fails)",
      copiedCode: "Bookmarklet code copied to clipboard!",
      copyFailed: "Failed to copy automatically. Please copy from the code box below.",
      tipsTitle: "Tips & Notes",
      tip1: "Click the bookmarklet to enter selection mode; hovering over any table highlights it with a blue border and row × column badge.",
      tip2: "Click any cell inside a table to copy it to your clipboard immediately. Click anywhere outside a table (or press ESC) to cancel automatically.",
      tip3: "Copies plain data only (text/plain) with no HTML formatting and excludes header rows by default, so raw data pastes cleanly into Excel, Google Sheets, Notion, or text editors.",
      tip4: "Due to browser security rules, pages with strict Content-Security-Policy (CSP) headers or cross-origin <iframe> tables may block bookmarklets.",
      demoTitle: "Live Demo Tables",
      demoDesc: "Click \"Test on This Page Now\" above, then click any table below to copy it.",
      demo1Title: "1. Standard Table (Commas, Quotes & Line Breaks)",
      demo2Title: "2. Merged Cells (colspan / rowspan)",
      demo3Title: "3. Modern ARIA Table (div + role=\"table\")",
      pasteTitle: "Paste Test Area",
      pastePlaceholder: "After clicking a table, press Ctrl+V (or Cmd+V) here to inspect the pasted text...",
      clearBtn: "Clear",
      bm: {
        exit: "Table picker exited",
        banner: "Hover over a table and click to copy (click outside or ESC to cancel)",
        notTable: "Not a table. Selection cancelled.",
        emptyTable: "Empty table with no data. Selection cancelled.",
        copied: "Copied to clipboard",
        copyFailed: "Failed to copy to clipboard",
        cancelled: "Table selection cancelled",
        dim: "{r} rows × {c} cols"
      }
    },
    ko: {
      bookmarkletName: "표 복사",
      installLabel: "설치 방법:",
      installHint: "왼쪽 파란 버튼을 브라우저 북마크 바(Ctrl+Shift+B / Cmd+Shift+B)로 드래그하세요.",
      formatLabel: "복사 형식",
      fmtTsv: "TSV (서식 없이 데이터만 · 엑셀/구글 시트)",
      fmtCsv: "CSV (쉼표 구분)",
      fmtMd: "Markdown 표",
      skipHeaderLabel: "제목 행 제외 (데이터만 복사)",
      btnTest: "지금 바로 이 페이지에서 테스트하기",
      btnCopyCode: "북마클릿 코드 복사",
      codeSummary: "수동 등록용 북마클릿 코드 보기 (드래그가 안 될 때)",
      copiedCode: "북마클릿 코드가 클립보드에 복사되었습니다!",
      copyFailed: "자동 복사에 실패했습니다. 아래 코드 상자에서 직접 복사해 주세요.",
      tipsTitle: "사용 팁 및 참고사항",
      tip1: "북마클릿을 클릭하면 선택 모드가 켜지며, 표 위에 마우스를 올리면 파란 테두리와 크기(행 × 열) 배지가 표시됩니다.",
      tip2: "표 안의 아무 셀이나 클릭하면 즉시 클립보드에 복사됩니다. 표 바깥을 클릭하거나 ESC를 누르면 자동으로 취소됩니다.",
      tip3: "HTML 서식을 제외하고 순수 데이터(text/plain)만 복사하며, 기본 설정으로 제목 행을 빼고 본문 데이터만 엑셀·구글 시트·노션·메모장에 깔끔하게 붙여넣을 수 있습니다.",
      tip4: "보안 정책(CSP)이 엄격한 일부 사이트나 다른 도메인(cross-origin)의 <iframe> 내부 표에서는 브라우저 보안상 동작하지 않을 수 있습니다.",
      demoTitle: "테스트용 데모 표",
      demoDesc: "위 \"지금 바로 이 페이지에서 테스트하기\" 버튼을 누른 뒤 아래 표 중 하나를 클릭해 보세요.",
      demo1Title: "1. 기본 표 + 특수문자 (쉼표, 큰따옴표, 줄바꿈)",
      demo2Title: "2. 셀 병합 (colspan / rowspan) 표",
      demo3Title: "3. 모던 웹 ARIA 표 (div + role=\"table\")",
      pasteTitle: "붙여넣기 테스트 영역",
      pastePlaceholder: "표를 클릭한 뒤 여기에 Ctrl+V를 눌러 복사된 결과를 확인해 보세요...",
      clearBtn: "지우기",
      bm: {
        exit: "표 선택 모드 종료",
        banner: "표 위에 마우스를 올리고 클릭하면 복사됩니다 (표 밖 클릭 또는 ESC: 취소)",
        notTable: "표가 아닌 영역을 클릭하여 취소되었습니다.",
        emptyTable: "추출할 데이터가 없는 빈 표입니다. 선택이 취소되었습니다.",
        copied: "클립보드에 복사 완료",
        copyFailed: "클립보드 복사에 실패했습니다",
        cancelled: "표 선택이 취소되었습니다",
        dim: "{r}행 × {c}열"
      }
    },
    zh: {
      bookmarkletName: "复制表格",
      installLabel: "安装方法：",
      installHint: "将左侧蓝色按钮拖拽到浏览器书签栏（Ctrl+Shift+B / Cmd+Shift+B）。",
      formatLabel: "复制格式",
      fmtTsv: "TSV（仅纯文本数据 · Excel / Sheets）",
      fmtCsv: "CSV（逗号分隔）",
      fmtMd: "Markdown 表格",
      skipHeaderLabel: "排除表头行（仅复制数据）",
      btnTest: "立即在此页面测试",
      btnCopyCode: "复制小书签代码",
      codeSummary: "查看手动添加代码（无法拖拽时使用）",
      copiedCode: "小书签代码已复制到剪贴板！",
      copyFailed: "自动复制失败，请从下方文本框手动复制。",
      tipsTitle: "使用提示与注意事项",
      tip1: "点击书签即可进入选择模式；鼠标悬停在表格上时会显示蓝色边框及行列尺寸。",
      tip2: "点击表格内任意单元格即可立即复制到剪贴板。点击表格外部（或按 ESC）即可自动取消。",
      tip3: "仅写入纯文本数据（text/plain），不包含 HTML 样式，且默认排除表头行，可直接将干净的数据粘贴到 Excel、Google Sheets、Notion 或文本编辑器中。",
      tip4: "受浏览器安全限制，启用严格 CSP 策略的页面或跨域 <iframe> 内的表格可能无法运行。",
      demoTitle: "在线测试表格",
      demoDesc: "点击上方的“立即在此页面测试”按钮，然后点击下方任意表格。",
      demo1Title: "1. 基础表格（逗号、引号与换行）",
      demo2Title: "2. 合并单元格 (colspan / rowspan)",
      demo3Title: "3. ARIA 现代网页表格 (div + role=\"table\")",
      pasteTitle: "粘贴测试区",
      pastePlaceholder: "点击表格后，在此处按 Ctrl+V 查看复制结果...",
      clearBtn: "清空",
      bm: {
        exit: "已退出表格选择模式",
        banner: "将鼠标悬停在表格上并点击即可复制（点击外部或按 ESC 取消）",
        notTable: "已点击表格外部，选择已取消。",
        emptyTable: "空表格，无可提取的数据，选择已取消。",
        copied: "已复制到剪贴板",
        copyFailed: "复制到剪贴板失败",
        cancelled: "已取消表格选择",
        dim: "{r}行 × {c}列"
      }
    },
    hi: {
      bookmarkletName: "टेबल कॉपी",
      installLabel: "इंस्टॉल कैसे करें:",
      installHint: "बाईं ओर के नीले बटन को अपने ब्राउज़र के बुकमार्क बार (Ctrl+Shift+B / Cmd+Shift+B) में खींचें।",
      formatLabel: "कॉपी फ़ॉर्मेट",
      fmtTsv: "TSV (केवल सादा डेटा — Excel / Sheets)",
      fmtCsv: "CSV (कॉमा-सेपरेटेड)",
      fmtMd: "Markdown टेबल",
      skipHeaderLabel: "हेडर पंक्तियाँ छोड़ें (केवल डेटा कॉपी करें)",
      btnTest: "अभी इस पेज पर टेस्ट करें",
      btnCopyCode: "बुकमार्कलेट कोड कॉपी करें",
      codeSummary: "मैनुअल सेटअप के लिए कोड देखें",
      copiedCode: "बुकमार्कलेट कोड क्लिपबोर्ड पर कॉपी हो गया!",
      copyFailed: "ऑटो कॉपी विफल। कृपया नीचे दिए गए बॉक्स से कॉपी करें।",
      tipsTitle: "सुझाव और नोट्स",
      tip1: "सिलेक्शन मोड शुरू करने के लिए बुकमार्कलेट पर क्लिक करें; टेबल पर होवर करने से नीला बॉर्डर और आकार दिखेगा।",
      tip2: "तुरंत कॉपी करने के लिए किसी भी सेल पर क्लिक करें। रद्द करने के लिए टेबल के बाहर क्लिक करें या ESC दबाएं।",
      tip3: "बिना HTML फ़ॉर्मेटिंग के केवल सादा डेटा (text/plain) कॉपी करता है और डिफ़ॉल्ट रूप से हेडर पंक्तियाँ हटा देता है, ताकि Excel, Sheets या Notion में साफ़ डेटा पेस्ट हो।",
      tip4: "कठोर CSP वाले पेज या क्रॉस-ओरिजिन <iframe> टेबल ब्राउज़र सुरक्षा के कारण ब्लॉक हो सकते हैं।",
      demoTitle: "लाइव डेमो टेबल",
      demoDesc: "ऊपर \"अभी इस पेज पर टेस्ट करें\" पर क्लिक करें और नीचे किसी भी टेबल को चुनें।",
      demo1Title: "1. सामान्य टेबल (कॉमा, कोट्स और नई लाइन)",
      demo2Title: "2. मर्ज किए गए सेल (colspan / rowspan)",
      demo3Title: "3. ARIA टेबल (div + role=\"table\")",
      pasteTitle: "पेस्ट टेस्ट क्षेत्र",
      pastePlaceholder: "टेबल पर क्लिक करने के बाद यहाँ Ctrl+V दबाएं...",
      clearBtn: "साफ़ करें",
      bm: {
        exit: "टेबल चयन मोड बंद",
        banner: "कॉपी करने के लिए किसी टेबल पर होवर करें और क्लिक करें (बाहर क्लिक या ESC: रद्द)",
        notTable: "टेबल के बाहर क्लिक किया गया, चयन रद्द।",
        emptyTable: "खाली टेबल, कोई डेटा नहीं। चयन रद्द।",
        copied: "क्लिपबोर्ड पर कॉपी हो गया",
        copyFailed: "क्लिपबोर्ड कॉपी विफल रही",
        cancelled: "टेबल चयन रद्द किया गया",
        dim: "{r} पंक्तियाँ × {c} कॉलम"
      }
    },
    es: {
      bookmarkletName: "Copiar Tabla",
      installLabel: "Cómo instalar:",
      installHint: "Arrastra el botón azul a la barra de marcadores de tu navegador (Ctrl+Shift+B / Cmd+Shift+B).",
      formatLabel: "Formato de copia",
      fmtTsv: "TSV (Solo datos sin formato — Excel / Sheets)",
      fmtCsv: "CSV (Separado por comas)",
      fmtMd: "Tabla Markdown",
      skipHeaderLabel: "Excluir filas de encabezado (solo datos)",
      btnTest: "Probar en esta página",
      btnCopyCode: "Copiar código",
      codeSummary: "Ver código para instalación manual",
      copiedCode: "¡Código del bookmarklet copiado al portapapeles!",
      copyFailed: "No se pudo copiar automáticamente. Cópialo manualmente abajo.",
      tipsTitle: "Consejos y notas",
      tip1: "Haz clic en el marcador para activar el selector; al pasar sobre una tabla verás un borde azul y sus dimensiones.",
      tip2: "Haz clic en cualquier celda para copiarla al instante. Haz clic fuera de una tabla (o pulsa ESC) para cancelar automáticamente.",
      tip3: "Copia solo texto plano (text/plain) sin formato HTML y excluye las filas de encabezado de forma predeterminada para pegar datos limpios en Excel, Google Sheets o Notion.",
      tip4: "Por seguridad del navegador, sitios con CSP estricto o <iframe> de otro dominio pueden bloquear bookmarklets.",
      demoTitle: "Tablas de prueba",
      demoDesc: "Pulsa \"Probar en esta página\" arriba y luego haz clic en cualquier tabla.",
      demo1Title: "1. Tabla estándar (comas, comillas y saltos de línea)",
      demo2Title: "2. Celdas combinadas (colspan / rowspan)",
      demo3Title: "3. Tabla ARIA moderna (div + role=\"table\")",
      pasteTitle: "Área de pegado",
      pastePlaceholder: "Después de elegir una tabla, pulsa Ctrl+V aquí para verificar el texto...",
      clearBtn: "Limpiar",
      bm: {
        exit: "Modo selector cerrado",
        banner: "Pasa sobre una tabla y haz clic para copiar (clic fuera o ESC: cancelar)",
        notTable: "No es una tabla. Selección cancelada.",
        emptyTable: "Tabla vacía sin datos. Selección cancelada.",
        copied: "Copiado al portapapeles",
        copyFailed: "Error al copiar al portapapeles",
        cancelled: "Selección de tabla cancelada",
        dim: "{r} filas × {c} cols"
      }
    },
    fr: {
      bookmarkletName: "Copier Tableau",
      installLabel: "Installation :",
      installHint: "Glissez le bouton bleu vers votre barre de favoris (Ctrl+Maj+B / Cmd+Maj+B).",
      formatLabel: "Format de copie",
      fmtTsv: "TSV (Données brutes uniquement — Excel / Sheets)",
      fmtCsv: "CSV (Séparé par virgules)",
      fmtMd: "Tableau Markdown",
      skipHeaderLabel: "Exclure les lignes d'en-tête (données seules)",
      btnTest: "Tester sur cette page",
      btnCopyCode: "Copier le code",
      codeSummary: "Afficher le code pour ajout manuel",
      copiedCode: "Code du bookmarklet copié !",
      copyFailed: "Échec de la copie automatique. Copiez le code ci-dessous.",
      tipsTitle: "Conseils et remarques",
      tip1: "Cliquez sur le favori pour activer le sélecteur ; survolez un tableau pour afficher le cadre bleu et ses dimensions.",
      tip2: "Cliquez dans une cellule pour copier instantanément. Cliquez hors d'un tableau (ou appuyez sur Échap) pour annuler automatiquement.",
      tip3: "Copie uniquement les données brutes (text/plain) sans mise en forme HTML et exclut les en-têtes par défaut pour coller proprement dans Excel, Google Sheets ou Notion.",
      tip4: "Les pages avec CSP stricte ou les <iframe> cross-origin peuvent bloquer les bookmarklets.",
      demoTitle: "Tableaux de démonstration",
      demoDesc: "Cliquez sur \"Tester sur cette page\" ci-dessus, puis cliquez sur un tableau.",
      demo1Title: "1. Tableau standard (virgules, guillemets, retours à la ligne)",
      demo2Title: "2. Cellules fusionnées (colspan / rowspan)",
      demo3Title: "3. Tableau ARIA moderne (div + role=\"table\")",
      pasteTitle: "Zone de test de collage",
      pastePlaceholder: "Après avoir cliqué sur un tableau, faites Ctrl+V ici...",
      clearBtn: "Effacer",
      bm: {
        exit: "Sélecteur désactivé",
        banner: "Survolez un tableau et cliquez pour copier (clic hors tableau ou Échap : annuler)",
        notTable: "Clic hors tableau : sélection annulée.",
        emptyTable: "Tableau vide sans données : sélection annulée.",
        copied: "Copié dans le presse-papiers",
        copyFailed: "Échec de la copie dans le presse-papiers",
        cancelled: "Sélection annulée",
        dim: "{r} lignes × {c} col."
      }
    },
    ja: {
      bookmarkletName: "表をコピー",
      installLabel: "インストール方法：",
      installHint: "左の青いボタンをブラウザのブックマークバー（Ctrl+Shift+B / Cmd+Shift+B）へドラッグしてください。",
      formatLabel: "コピー形式",
      fmtTsv: "TSV（書式なしデータのみ · Excel / Sheets）",
      fmtCsv: "CSV（カンマ区切り）",
      fmtMd: "Markdown テーブル",
      skipHeaderLabel: "見出し行を除外（データのみコピー）",
      btnTest: "今すぐこのページでテスト",
      btnCopyCode: "ブックマークレットコードをコピー",
      codeSummary: "手動登録用のコードを表示（ドラッグできない場合）",
      copiedCode: "ブックマークレットコードをコピーしました！",
      copyFailed: "自動コピーに失敗しました。下のボックスから手動でコピーしてください。",
      tipsTitle: "使い方のヒントと注意点",
      tip1: "ブックマークレットをクリックすると選択モードになり、表にマウスを乗せると青い枠とサイズ（行×列）が表示されます。",
      tip2: "表内の任意のセルをクリックすると即座にコピーされます。表の外をクリックする（または ESC を押す）と自動でキャンセルされます。",
      tip3: "HTML書式を含めずプレーンデータ（text/plain）のみをコピーし、既定で見出し行を除外するため、Excel・Googleスプレッドシート・Notion にデータだけをきれいに貼り付けられます。",
      tip4: "厳格な CSP ポリシーを持つサイトや別ドメインの <iframe> 内の表では動作しない場合があります。",
      demoTitle: "テスト用デモ表",
      demoDesc: "上の「今すぐこのページでテスト」をクリックした後、下の表をクリックしてください。",
      demo1Title: "1. 基本の表（カンマ・引用符・改行を含む）",
      demo2Title: "2. 結合セル（colspan / rowspan）",
      demo3Title: "3. モダン ARIA テーブル（div + role=\"table\"）",
      pasteTitle: "貼り付けテストエリア",
      pastePlaceholder: "表をクリックした後、ここに Ctrl+V で貼り付けて確認してください...",
      clearBtn: "クリア",
      bm: {
        exit: "表選択モードを終了しました",
        banner: "表の上にマウスを乗せてクリックするとコピーされます（表外クリックまたはESCで中止）",
        notTable: "表以外の場所がクリックされたため中止しました。",
        emptyTable: "データのない空の表のため中止しました。",
        copied: "クリップボードにコピーしました",
        copyFailed: "クリップボードへのコピーに失敗しました",
        cancelled: "表の選択をキャンセルしました",
        dim: "{r}行 × {c}列"
      }
    },
    pt: {
      bookmarkletName: "Copiar Tabela",
      installLabel: "Como instalar:",
      installHint: "Arraste o botão azul à esquerda para a barra de favoritos (Ctrl+Shift+B / Cmd+Shift+B).",
      formatLabel: "Formato de cópia",
      fmtTsv: "TSV (Somente dados sem formatação — Excel / Sheets)",
      fmtCsv: "CSV (Separado por vírgulas)",
      fmtMd: "Tabela Markdown",
      skipHeaderLabel: "Excluir linhas de cabeçalho (somente dados)",
      btnTest: "Testar nesta página",
      btnCopyCode: "Copiar código",
      codeSummary: "Ver código para configuração manual",
      copiedCode: "Código do bookmarklet copiado!",
      copyFailed: "Falha ao copiar automaticamente. Copie manualmente abaixo.",
      tipsTitle: "Dicas e observações",
      tip1: "Clique no favorito para ativar o seletor; passe o mouse sobre uma tabela para ver a borda azul e as dimensões.",
      tip2: "Clique em qualquer célula para copiar na hora. Clique fora de uma tabela (ou pressione ESC) para cancelar automaticamente.",
      tip3: "Copia apenas dados em texto simples (text/plain) sem formatação HTML e exclui as linhas de cabeçalho por padrão para colar dados limpos no Excel, Google Sheets ou Notion.",
      tip4: "Páginas com CSP restrito ou <iframe> de outra origem podem bloquear bookmarklets por segurança.",
      demoTitle: "Tabelas de demonstração",
      demoDesc: "Clique em \"Testar nesta página\" acima e depois clique em uma tabela abaixo.",
      demo1Title: "1. Tabela padrão (vírgulas, aspas e quebras de linha)",
      demo2Title: "2. Células mescladas (colspan / rowspan)",
      demo3Title: "3. Tabela ARIA moderna (div + role=\"table\")",
      pasteTitle: "Área de teste de colagem",
      pastePlaceholder: "Após clicar em uma tabela, pressione Ctrl+V aqui para conferir...",
      clearBtn: "Limpar",
      bm: {
        exit: "Seletor de tabela encerrado",
        banner: "Passe sobre uma tabela e clique para copiar (clique fora ou ESC: cancelar)",
        notTable: "Não é uma tabela. Seleção cancelada.",
        emptyTable: "Tabela vazia sem dados. Seleção cancelada.",
        copied: "Copiado para a área de transferência",
        copyFailed: "Falha ao copiar para a área de transferência",
        cancelled: "Seleção de tabela cancelada",
        dim: "{r} linhas × {c} cols"
      }
    },
    de: {
      bookmarkletName: "Tabelle kopieren",
      installLabel: "Installation:",
      installHint: "Ziehen Sie den blauen Button in Ihre Lesezeichenleiste (Strg+Umschalt+B / Cmd+Shift+B).",
      formatLabel: "Kopierformat",
      fmtTsv: "TSV (Nur Klartext-Daten — Excel / Sheets)",
      fmtCsv: "CSV (Kommagetrennt)",
      fmtMd: "Markdown-Tabelle",
      skipHeaderLabel: "Kopfzeilen ausschließen (nur Daten kopieren)",
      btnTest: "Jetzt auf dieser Seite testen",
      btnCopyCode: "Bookmarklet-Code kopieren",
      codeSummary: "Code für manuelle Einrichtung anzeigen",
      copiedCode: "Bookmarklet-Code in die Zwischenablage kopiert!",
      copyFailed: "Automatisches Kopieren fehlgeschlagen. Bitte unten manuell kopieren.",
      tipsTitle: "Tipps & Hinweise",
      tip1: "Klicken Sie auf das Bookmarklet, um den Auswahlmodus zu starten; beim Überfahren einer Tabelle erscheinen blauer Rahmen und Größe.",
      tip2: "Klicken Sie auf eine beliebige Zelle, um sofort zu kopieren. Ein Klick außerhalb einer Tabelle (oder ESC) beendet den Modus automatisch.",
      tip3: "Kopiert nur reine Textdaten (text/plain) ohne HTML-Formatierung und schließt Kopfzeilen standardmäßig aus, sodass Rohdaten sauber in Excel, Google Sheets oder Notion eingefügt werden.",
      tip4: "Strenge CSP-Richtlinien oder Cross-Origin-<iframe>s können Bookmarklets aus Sicherheitsgründen blockieren.",
      demoTitle: "Demo-Tabellen zum Testen",
      demoDesc: "Klicken Sie oben auf \"Jetzt auf dieser Seite testen\" und wählen Sie unten eine Tabelle.",
      demo1Title: "1. Standardtabelle (Kommas, Anführungszeichen, Zeilenumbrüche)",
      demo2Title: "2. Verbundene Zellen (colspan / rowspan)",
      demo3Title: "3. Moderne ARIA-Tabelle (div + role=\"table\")",
      pasteTitle: "Einfüge-Testbereich",
      pastePlaceholder: "Nach Klick auf eine Tabelle hier Strg+V drücken...",
      clearBtn: "Leeren",
      bm: {
        exit: "Tabellenauswahl beendet",
        banner: "Maus über Tabelle bewegen und klicken zum Kopieren (Klick außerhalb oder ESC: Abbruch)",
        notTable: "Keine Tabelle. Auswahl abgebrochen.",
        emptyTable: "Leere Tabelle ohne Daten. Auswahl abgebrochen.",
        copied: "In Zwischenablage kopiert",
        copyFailed: "Kopieren in Zwischenablage fehlgeschlagen",
        cancelled: "Tabellenauswahl abgebrochen",
        dim: "{r} Zeilen × {c} Spalten"
      }
    }
  };

  function getLoc(lang) {
    return I18N[lang] || I18N.en;
  }

  function buildBookmarkletSource(lang, format, skipHeader) {
    const loc = getLoc(lang);
    const L = JSON.stringify(loc.bm);
    const FMT = JSON.stringify(format || "tsv");
    const SKIP_HEADER = JSON.stringify(skipHeader !== false);

    const raw = [
      "(() => {",
      "  const CLEANUP_KEY = '__tableClipboardPickerCleanup';",
      "  const TABLE_SELECTOR = 'table, [role=\"table\"], [role=\"grid\"], [role=\"treegrid\"]';",
      "  const ARIA_CELL_SELECTOR = '[role=\"columnheader\"], [role=\"rowheader\"], [role=\"cell\"], [role=\"gridcell\"]';",
      "  const L = " + L + ";",
      "  const FMT = " + FMT + ";",
      "  const SKIP_HEADER = " + SKIP_HEADER + ";",
      "  function showToast(message, durationMs) {",
      "    const parent = document.body || document.documentElement;",
      "    if (!parent) return;",
      "    const toast = document.createElement('div');",
      "    toast.textContent = message;",
      "    toast.style.cssText = [",
      "      'position:fixed',",
      "      'bottom:24px',",
      "      'left:50%',",
      "      'transform:translateX(-50%)',",
      "      'z-index:2147483647',",
      "      'background:#0f172a',",
      "      'color:#ffffff',",
      "      'padding:10px 18px',",
      "      'border-radius:9999px',",
      "      'font:600 13px/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,\"Noto Sans KR\",sans-serif',",
      "      'box-shadow:0 10px 25px rgba(15,23,42,0.35)',",
      "      'pointer-events:none',",
      "      'white-space:nowrap'",
      "    ].join(';');",
      "    parent.appendChild(toast);",
      "    setTimeout(() => {",
      "      if (toast.parentNode) toast.parentNode.removeChild(toast);",
      "    }, durationMs || 2000);",
      "  }",
      "  if (typeof window[CLEANUP_KEY] === 'function') {",
      "    window[CLEANUP_KEY]();",
      "    showToast(L.exit, 1500);",
      "    return;",
      "  }",
      "  const rootParent = document.body || document.documentElement;",
      "  if (!rootParent) return;",
      "  const prevCursor = document.documentElement ? document.documentElement.style.cursor : '';",
      "  if (document.documentElement) {",
      "    document.documentElement.style.cursor = 'crosshair';",
      "  }",
      "  const banner = document.createElement('div');",
      "  banner.textContent = L.banner;",
      "  banner.style.cssText = [",
      "    'position:fixed',",
      "    'top:12px',",
      "    'left:50%',",
      "    'transform:translateX(-50%)',",
      "    'z-index:2147483647',",
      "    'pointer-events:none',",
      "    'background:rgba(15,23,42,0.92)',",
      "    'color:#ffffff',",
      "    'padding:10px 18px',",
      "    'border-radius:9999px',",
      "    'font:600 13px/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,\"Noto Sans KR\",sans-serif',",
      "    'box-shadow:0 8px 24px rgba(0,0,0,0.28)',",
      "    'white-space:nowrap'",
      "  ].join(';');",
      "  const highlight = document.createElement('div');",
      "  highlight.style.cssText = [",
      "    'position:fixed',",
      "    'z-index:2147483646',",
      "    'pointer-events:none',",
      "    'border:3px solid #2563eb',",
      "    'background:rgba(37,99,235,0.12)',",
      "    'border-radius:4px',",
      "    'box-sizing:border-box',",
      "    'display:none'",
      "  ].join(';');",
      "  const badge = document.createElement('div');",
      "  badge.style.cssText = [",
      "    'position:absolute',",
      "    'top:-24px',",
      "    'left:-3px',",
      "    'background:#2563eb',",
      "    'color:#ffffff',",
      "    'padding:2px 8px',",
      "    'border-radius:4px 4px 0 0',",
      "    'font:600 11px/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,\"Noto Sans KR\",sans-serif',",
      "    'white-space:nowrap'",
      "  ].join(';');",
      "  highlight.appendChild(badge);",
      "  rootParent.appendChild(highlight);",
      "  rootParent.appendChild(banner);",
      "  let currentTable = null;",
      "  let cleanedUp = false;",
      "  function formatDim(r, c) {",
      "    return L.dim.replace('{r}', r).replace('{c}', c);",
      "  }",
      "  function findTable(target) {",
      "    if (!target) return null;",
      "    const el = typeof target.closest === 'function' ? target : target.parentElement;",
      "    return el && typeof el.closest === 'function' ? el.closest(TABLE_SELECTOR) : null;",
      "  }",
      "  function getFormControlText(cell) {",
      "    if (!cell || typeof cell.querySelectorAll !== 'function') return '';",
      "    const controls = cell.querySelectorAll('input, textarea, select');",
      "    for (let i = 0; i < controls.length; i++) {",
      "      const ctrl = controls[i];",
      "      const tag = ctrl.tagName ? ctrl.tagName.toUpperCase() : '';",
      "      if (tag === 'INPUT') {",
      "        const type = (ctrl.type || '').toLowerCase();",
      "        if (type === 'hidden') continue;",
      "        if (type === 'checkbox' || type === 'radio') {",
      "          return ctrl.checked ? 'true' : 'false';",
      "        }",
      "        return String(ctrl.value || '').trim();",
      "      }",
      "      if (tag === 'TEXTAREA') {",
      "        return String(ctrl.value || '').trim();",
      "      }",
      "      if (tag === 'SELECT') {",
      "        if (ctrl.selectedOptions && ctrl.selectedOptions.length > 0) {",
      "          return Array.from(ctrl.selectedOptions)",
      "            .map((opt) => String(opt.textContent || opt.value || '').trim())",
      "            .filter(Boolean)",
      "            .join(', ');",
      "        }",
      "        return String(ctrl.value || '').trim();",
      "      }",
      "    }",
      "    return '';",
      "  }",
      "  function getCellText(cell) {",
      "    if (!cell) return '';",
      "    const raw = cell.innerText !== undefined ? cell.innerText : (cell.textContent || '');",
      "    const normalized = String(raw).replace(/\\r\\n?/g, '\\n').trim();",
      "    if (normalized) return normalized;",
      "    return getFormControlText(cell);",
      "  }",
      "  function parseSpan(rawVal, defaultVal, maxVal) {",
      "    const parsed = parseInt(rawVal, 10);",
      "    if (isNaN(parsed) || parsed < 1) return defaultVal;",
      "    return Math.min(parsed, maxVal);",
      "  }",
      "  function buildGridFromRowPairs(rowEntries, getRowSpan, getColSpan) {",
      "    const grid = [];",
      "    let maxCols = 0;",
      "    const totalRows = rowEntries.length;",
      "    for (let r = 0; r < totalRows; r++) {",
      "      if (!grid[r]) grid[r] = [];",
      "      const cells = rowEntries[r];",
      "      let c = 0;",
      "      for (let i = 0; i < cells.length; i++) {",
      "        const cell = cells[i];",
      "        while (grid[r][c] !== undefined) {",
      "          c++;",
      "        }",
      "        const rs = getRowSpan(cell, r, totalRows);",
      "        const cs = getColSpan(cell);",
      "        const text = getCellText(cell);",
      "        for (let dr = 0; dr < rs; dr++) {",
      "          const targetRow = r + dr;",
      "          if (!grid[targetRow]) grid[targetRow] = [];",
      "          for (let dc = 0; dc < cs; dc++) {",
      "            const targetCol = c + dc;",
      "            if (grid[targetRow][targetCol] === undefined) {",
      "              grid[targetRow][targetCol] = dr === 0 && dc === 0 ? text : '';",
      "            }",
      "          }",
      "        }",
      "        if (c + cs > maxCols) {",
      "          maxCols = c + cs;",
      "        }",
      "        c += cs;",
      "      }",
      "    }",
      "    for (let r = 0; r < grid.length; r++) {",
      "      const row = grid[r] || [];",
      "      while (row.length < maxCols) {",
      "        row.push('');",
      "      }",
      "      for (let c = 0; c < maxCols; c++) {",
      "        if (row[c] === undefined) row[c] = '';",
      "      }",
      "      grid[r] = row;",
      "    }",
      "    return grid;",
      "  }",
      "  function extractTable(tableEl) {",
      "    if (!tableEl) return [];",
      "    const tag = tableEl.tagName ? tableEl.tagName.toUpperCase() : '';",
      "    if (tag === 'TABLE') {",
      "      const rows = Array.from(tableEl.rows || []);",
      "      const rowEntries = rows.map((row) => Array.from(row.cells || []));",
      "      const grid = buildGridFromRowPairs(",
      "        rowEntries,",
      "        (cell, r, totalRows) => {",
      "          const attr = typeof cell.getAttribute === 'function' ? cell.getAttribute('rowspan') : null;",
      "          if (attr === '0') return Math.max(1, totalRows - r);",
      "          const raw = attr !== null && attr !== undefined ? attr : cell.rowSpan;",
      "          return parseSpan(raw, 1, Math.max(1, totalRows - r));",
      "        },",
      "        (cell) => {",
      "          const attr = typeof cell.getAttribute === 'function' ? cell.getAttribute('colspan') : null;",
      "          const raw = attr !== null && attr !== undefined ? attr : cell.colSpan;",
      "          return parseSpan(raw, 1, 500);",
      "        }",
      "      );",
      "      if (!SKIP_HEADER || grid.length === 0) return grid;",
      "      let headerRowCount = 0;",
      "      for (let r = 0; r < rows.length; r++) {",
      "        const pTag = rows[r].parentNode && rows[r].parentNode.tagName ? rows[r].parentNode.tagName.toUpperCase() : '';",
      "        if (pTag === 'THEAD') headerRowCount++;",
      "        else break;",
      "      }",
      "      for (let r = headerRowCount; r < rowEntries.length; r++) {",
      "        const cells = rowEntries[r];",
      "        if (cells.length === 0) break;",
      "        let thCount = 0;",
      "        for (let i = 0; i < cells.length; i++) {",
      "          if (cells[i].tagName && cells[i].tagName.toUpperCase() === 'TH') thCount++;",
      "        }",
      "        if (thCount === cells.length || (thCount >= 2 && thCount >= cells.length - 1)) {",
      "          headerRowCount++;",
      "        } else {",
      "          break;",
      "        }",
      "      }",
      "      if (headerRowCount === 0 && rowEntries.length > 1) {",
      "        headerRowCount = 1;",
      "      }",
      "      return headerRowCount > 0 ? grid.slice(headerRowCount) : grid;",
      "    }",
      "    const allRows = Array.from(tableEl.querySelectorAll('[role=\"row\"]')).filter(",
      "      (row) => row.closest(TABLE_SELECTOR) === tableEl",
      "    );",
      "    const rowEntries = allRows.map((row) =>",
      "      Array.from(row.querySelectorAll(ARIA_CELL_SELECTOR)).filter(",
      "        (cell) => cell.closest('[role=\"row\"]') === row",
      "      )",
      "    );",
      "    const grid = buildGridFromRowPairs(",
      "      rowEntries,",
      "      (cell, r, totalRows) => {",
      "        const attr = typeof cell.getAttribute === 'function' ? cell.getAttribute('aria-rowspan') : null;",
      "        return parseSpan(attr, 1, Math.max(1, totalRows - r));",
      "      },",
      "      (cell) => {",
      "        const attr = typeof cell.getAttribute === 'function' ? cell.getAttribute('aria-colspan') : null;",
      "        return parseSpan(attr, 1, 500);",
      "      }",
      "    );",
      "    if (!SKIP_HEADER || grid.length === 0) return grid;",
      "    let headerRowCount = 0;",
      "    for (let r = 0; r < rowEntries.length; r++) {",
      "      const cells = rowEntries[r];",
      "      if (cells.length === 0) break;",
      "      let colHeaderCount = 0;",
      "      for (let i = 0; i < cells.length; i++) {",
      "        if (typeof cells[i].getAttribute === 'function' && cells[i].getAttribute('role') === 'columnheader') {",
      "          colHeaderCount++;",
      "        }",
      "      }",
      "      if (colHeaderCount === cells.length || (colHeaderCount >= 2 && colHeaderCount >= cells.length - 1)) {",
      "        headerRowCount++;",
      "      } else {",
      "        break;",
      "      }",
      "    }",
      "    if (headerRowCount === 0 && rowEntries.length > 1) {",
      "      headerRowCount = 1;",
      "    }",
      "    return headerRowCount > 0 ? grid.slice(headerRowCount) : grid;",
      "  }",
      "  function escapeTsvCell(value) {",
      "    const str = String(value === null || value === undefined ? '' : value);",
      "    if (/[\"\\t\\r\\n]/.test(str)) {",
      "      return '\"' + str.replace(/\"/g, '\"\"') + '\"';",
      "    }",
      "    return str;",
      "  }",
      "  function toTsv(rows) {",
      "    return rows.map((row) => row.map(escapeTsvCell).join('\\t')).join('\\r\\n');",
      "  }",
      "  function escapeCsvCell(value) {",
      "    const str = String(value === null || value === undefined ? '' : value);",
      "    if (/[,\"\\r\\n]/.test(str)) {",
      "      return '\"' + str.replace(/\"/g, '\"\"') + '\"';",
      "    }",
      "    return str;",
      "  }",
      "  function toCsv(rows) {",
      "    return rows.map((row) => row.map(escapeCsvCell).join(',')).join('\\r\\n');",
      "  }",
      "  function escapeMdCell(value) {",
      "    return String(value === null || value === undefined ? '' : value)",
      "      .replace(/\\|/g, '\\\\|')",
      "      .replace(/\\r?\\n/g, '<br>');",
      "  }",
      "  function toMarkdown(rows) {",
      "    if (!rows.length) return '';",
      "    const header = '| ' + rows[0].map(escapeMdCell).join(' | ') + ' |';",
      "    const sep = '| ' + rows[0].map(() => '---').join(' | ') + ' |';",
      "    const body = rows.slice(1).map((row) => '| ' + row.map(escapeMdCell).join(' | ') + ' |');",
      "    return [header, sep].concat(body).join('\\n');",
      "  }",
      "  function copyWithExecCommand(plain) {",
      "    const parent = document.body || document.documentElement;",
      "    if (!parent || typeof document.execCommand !== 'function') return false;",
      "    const textarea = document.createElement('textarea');",
      "    textarea.value = plain;",
      "    textarea.readOnly = true;",
      "    textarea.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none;';",
      "    function onCopy(e) {",
      "      e.preventDefault();",
      "      if (e.clipboardData && typeof e.clipboardData.setData === 'function') {",
      "        e.clipboardData.setData('text/plain', plain);",
      "      }",
      "    }",
      "    document.addEventListener('copy', onCopy, true);",
      "    parent.appendChild(textarea);",
      "    let ok = false;",
      "    try {",
      "      textarea.select();",
      "      ok = Boolean(document.execCommand('copy'));",
      "    } catch (err) {",
      "      ok = false;",
      "    } finally {",
      "      document.removeEventListener('copy', onCopy, true);",
      "      if (textarea.parentNode) textarea.parentNode.removeChild(textarea);",
      "    }",
      "    return ok;",
      "  }",
      "  function copyTableToClipboard(plain) {",
      "    const clip = typeof navigator !== 'undefined' ? navigator.clipboard : null;",
      "    if (clip && typeof clip.writeText === 'function') {",
      "      return clip.writeText(plain).then(",
      "        () => true,",
      "        () => copyWithExecCommand(plain)",
      "      );",
      "    }",
      "    return Promise.resolve(copyWithExecCommand(plain));",
      "  }",
      "  function updateHighlight(tableEl) {",
      "    if (!tableEl) {",
      "      highlight.style.display = 'none';",
      "      return;",
      "    }",
      "    const rect = tableEl.getBoundingClientRect();",
      "    highlight.style.display = 'block';",
      "    highlight.style.top = rect.top + 'px';",
      "    highlight.style.left = rect.left + 'px';",
      "    highlight.style.width = rect.width + 'px';",
      "    highlight.style.height = rect.height + 'px';",
      "    const grid = extractTable(tableEl);",
      "    const rowCount = grid.length;",
      "    const colCount = rowCount > 0 ? grid[0].length : 0;",
      "    badge.textContent = formatDim(rowCount, colCount);",
      "    badge.style.top = rect.top < 28 ? '2px' : '-24px';",
      "  }",
      "  function onMouseMove(e) {",
      "    const tableEl = findTable(e.target);",
      "    currentTable = tableEl;",
      "    updateHighlight(tableEl);",
      "  }",
      "  function onViewportChange() {",
      "    if (currentTable) {",
      "      updateHighlight(currentTable);",
      "    }",
      "  }",
      "  function onClick(e) {",
      "    e.preventDefault();",
      "    e.stopPropagation();",
      "    if (typeof e.stopImmediatePropagation === 'function') {",
      "      e.stopImmediatePropagation();",
      "    }",
      "    const tableEl = findTable(e.target);",
      "    if (!tableEl) {",
      "      cleanup();",
      "      showToast(L.cancelled, 1500);",
      "      return;",
      "    }",
      "    const rows = extractTable(tableEl);",
      "    const rowCount = rows.length;",
      "    const colCount = rowCount > 0 ? rows[0].length : 0;",
      "    if (rowCount === 0 || colCount === 0) {",
      "      cleanup();",
      "      showToast(L.emptyTable, 2000);",
      "      return;",
      "    }",
      "    let plain = '';",
      "    if (FMT === 'csv') {",
      "      plain = toCsv(rows);",
      "    } else if (FMT === 'md') {",
      "      plain = toMarkdown(rows);",
      "    } else {",
      "      plain = toTsv(rows);",
      "    }",
      "    cleanup();",
      "    copyTableToClipboard(plain).then((ok) => {",
      "      if (ok) {",
      "        showToast(L.copied + ' (' + formatDim(rowCount, colCount) + ')', 2500);",
      "      } else {",
      "        showToast(L.copyFailed, 2500);",
      "      }",
      "    });",
      "  }",
      "  function onKeyDown(e) {",
      "    if (e.key === 'Escape') {",
      "      e.preventDefault();",
      "      cleanup();",
      "      showToast(L.cancelled, 1500);",
      "    }",
      "  }",
      "  function cleanup() {",
      "    if (cleanedUp) return;",
      "    cleanedUp = true;",
      "    document.removeEventListener('mousemove', onMouseMove, true);",
      "    document.removeEventListener('click', onClick, true);",
      "    document.removeEventListener('keydown', onKeyDown, true);",
      "    document.removeEventListener('scroll', onViewportChange, true);",
      "    window.removeEventListener('resize', onViewportChange, true);",
      "    if (highlight.parentNode) highlight.parentNode.removeChild(highlight);",
      "    if (banner.parentNode) banner.parentNode.removeChild(banner);",
      "    if (document.documentElement) {",
      "      document.documentElement.style.cursor = prevCursor;",
      "    }",
      "    if (window[CLEANUP_KEY] === cleanup) {",
      "      delete window[CLEANUP_KEY];",
      "    }",
      "  }",
      "  window[CLEANUP_KEY] = cleanup;",
      "  document.addEventListener('mousemove', onMouseMove, true);",
      "  document.addEventListener('click', onClick, true);",
      "  document.addEventListener('keydown', onKeyDown, true);",
      "  document.addEventListener('scroll', onViewportChange, true);",
      "  window.addEventListener('resize', onViewportChange, true);",
      "})();"
    ];

    return raw.map((line) => line.trim()).filter(Boolean).join("\n");
  }

  function buildBookmarkletUrl(lang, format, skipHeader) {
    return "javascript:" + encodeURIComponent(buildBookmarkletSource(lang, format, skipHeader));
  }

  if (typeof window !== "undefined") {
    window.__TABLE_COPY_TOOL = {
      I18N,
      buildBookmarkletSource,
      buildBookmarkletUrl
    };
  }

  if (typeof document === "undefined") return;

  const linkEl = document.getElementById("tc-bookmarklet-link");
  const formatEl = document.getElementById("tc-format");
  const skipHeaderEl = document.getElementById("tc-skip-header");
  const codeEl = document.getElementById("tc-code");
  const testBtn = document.getElementById("tc-test-btn");
  const copyBtn = document.getElementById("tc-copy-btn");
  const statusEl = document.getElementById("tc-status");
  const detailsEl = document.getElementById("tc-code-details");
  const pasteArea = document.getElementById("tc-paste-area");
  const pasteClearBtn = document.getElementById("tc-paste-clear");

  if (!linkEl || !formatEl || !codeEl) return;

  const DEMO_CONTENT = {
    en: {
      t1Headers: ["Product", "Description", "Price (USD)"],
      t1Rows: [
        ["Mechanical Keyboard", "Silent red switches, wireless", "$149.00"],
        ['Monitor Arm "Pro"', "Supports up to 34-inch<br>Includes cable organizer", "$89.50"],
        ["Laptop Stand", "Aluminum alloy / angle adjustable", "$32.00"]
      ],
      t2HeadersTop: ["Region", "H1 Revenue ($M)", "Notes"],
      t2HeadersSub: ["Q1", "Q2"],
      t2Rows: [
        [{ text: "North America", rowspan: 2 }, "120", "145", "NYC HQ"],
        ["98", "110", "SF Branch"],
        ["Europe", "76", "84", "London Hub"]
      ],
      t3Headers: ["Name", "Team", "Status"],
      t3Rows: [
        ["Alice Kim", "Data Analytics", "Active"],
        ["David Park", "Platform Eng", "On Leave"]
      ]
    },
    ko: {
      t1Headers: ["상품명", "설명", "가격(원)"],
      t1Rows: [
        ["프리미엄 키보드", "저소음 적축, 무선 지원", "149,000"],
        ['모니터 암 "프로"', "최대 34인치 지원<br>케이블 정리 홀더 포함", "89,500"],
        ["노트북 거치대", "알루미늄 합금 / 각도 조절", "32,000"]
      ],
      t2HeadersTop: ["지역", "상반기 매출(백만원)", "비고"],
      t2HeadersSub: ["1분기", "2분기"],
      t2Rows: [
        [{ text: "수도권", rowspan: 2 }, "120", "145", "서울 본사"],
        ["98", "110", "경기 지사"],
        ["부산/경남", "76", "84", "해운대 센터"]
      ],
      t3Headers: ["이름", "부서", "상태"],
      t3Rows: [
        ["김서연", "데이터분석팀", "재직"],
        ["이도현", "플랫폼개발팀", "휴가"]
      ]
    }
  };

  function getLang() {
    if (window.MiniToolkitI18n && typeof window.MiniToolkitI18n.getLang === "function") {
      return window.MiniToolkitI18n.getLang();
    }
    return "en";
  }

  function showStatus(type, message) {
    if (!statusEl) return;
    statusEl.className = "status-bar show " + type;
    statusEl.textContent = message;
  }

  function renderDemoTables(lang) {
    const data = lang === "ko" ? DEMO_CONTENT.ko : DEMO_CONTENT.en;
    const t1 = document.getElementById("tc-demo-1");
    if (t1) {
      const ths = data.t1Headers.map((h) => "<th>" + h + "</th>").join("");
      const trs = data.t1Rows
        .map((row) => "<tr>" + row.map((cell) => "<td>" + cell + "</td>").join("") + "</tr>")
        .join("");
      t1.innerHTML = "<thead><tr>" + ths + "</tr></thead><tbody>" + trs + "</tbody>";
    }

    const t2 = document.getElementById("tc-demo-2");
    if (t2) {
      const hTop = data.t2HeadersTop;
      const hSub = data.t2HeadersSub;
      const thead =
        "<thead><tr>" +
        '<th rowspan="2">' + hTop[0] + "</th>" +
        '<th colspan="2">' + hTop[1] + "</th>" +
        '<th rowspan="2">' + hTop[2] + "</th>" +
        "</tr><tr><th>" + hSub[0] + "</th><th>" + hSub[1] + "</th></tr></thead>";
      const tbodyRows = data.t2Rows
        .map((row) => {
          const cells = row
            .map((cell) => {
              if (typeof cell === "object" && cell !== null) {
                return '<td rowspan="' + cell.rowspan + '">' + cell.text + "</td>";
              }
              return "<td>" + cell + "</td>";
            })
            .join("");
          return "<tr>" + cells + "</tr>";
        })
        .join("");
      t2.innerHTML = thead + "<tbody>" + tbodyRows + "</tbody>";
    }

    const t3 = document.getElementById("tc-demo-3");
    if (t3) {
      const headHtml =
        '<div class="aria-row" role="row">' +
        data.t3Headers.map((h) => '<div class="aria-head" role="columnheader">' + h + "</div>").join("") +
        "</div>";
      const rowsHtml = data.t3Rows
        .map(
          (row) =>
            '<div class="aria-row" role="row">' +
            row.map((cell) => '<div class="aria-cell" role="cell">' + cell + "</div>").join("") +
            "</div>"
        )
        .join("");
      t3.innerHTML = headHtml + rowsHtml;
    }
  }

  function applyUI() {
    const lang = getLang();
    const loc = getLoc(lang);
    const fmt = formatEl.value || "tsv";
    const skipHeader = skipHeaderEl ? skipHeaderEl.checked : true;
    const url = buildBookmarkletUrl(lang, fmt, skipHeader);

    linkEl.href = url;
    linkEl.textContent = loc.bookmarkletName;
    linkEl.title = loc.installHint;
    codeEl.value = url;

    document.querySelectorAll("[data-tb-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tb-i18n");
      if (loc[key]) el.textContent = loc[key];
    });

    document.querySelectorAll("[data-tb-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-tb-placeholder");
      if (loc[key]) el.setAttribute("placeholder", loc[key]);
    });

    renderDemoTables(lang);
  }

  formatEl.addEventListener("change", () => {
    applyUI();
    if (statusEl) {
      statusEl.className = "status-bar";
      statusEl.textContent = "";
    }
  });

  if (skipHeaderEl) {
    skipHeaderEl.addEventListener("change", () => {
      applyUI();
      if (statusEl) {
        statusEl.className = "status-bar";
        statusEl.textContent = "";
      }
    });
  }

  if (testBtn) {
    testBtn.addEventListener("click", () => {
      const raw = codeEl.value.replace(/^javascript:/, "");
      const fn = new Function(decodeURIComponent(raw));
      fn();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const loc = getLoc(getLang());
      const text = codeEl.value;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text).then(
          () => showStatus("success", loc.copiedCode),
          fallbackCopy
        );
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        try {
          if (detailsEl) detailsEl.open = true;
          codeEl.focus();
          codeEl.select();
          const ok = typeof document.execCommand === "function" && document.execCommand("copy");
          if (ok) {
            showStatus("success", loc.copiedCode);
          } else {
            showStatus("error", loc.copyFailed);
          }
        } catch {
          showStatus("error", loc.copyFailed);
        }
      }
    });
  }

  if (pasteClearBtn && pasteArea) {
    pasteClearBtn.addEventListener("click", () => {
      pasteArea.value = "";
      pasteArea.focus();
    });
  }

  window.addEventListener("mini-toolkit-lang-change", applyUI);
  applyUI();
})();

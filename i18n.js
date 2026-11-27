// =====================================================================
// خلاص · Khlass — قاموس الترجمة الموحّد (عربي / Français)
// Shared by index.html and statement.html.
// Each entry: key: [arabic, french]. A value may be a string with {0} {1}
// placeholders, a function (for plurals), an array or an object.
// =====================================================================
(function(){
'use strict';
const pl=(n,one,many)=>n+' '+(n>1?many:one);
const D={
 // ---------- general ----------
 brand:['خلاص','Khlass'],
 tagline:['دفتر الموردين الذكي','Le carnet fournisseurs intelligent'],
 appTitle:['خلاص · دفتر الموردين','Khlass · Carnet fournisseurs'],
 shopBook:['دفتر الموردين','Carnet fournisseurs'],
 cur:['دج','DA'],
 months:[['جانفي','فيفري','مارس','أفريل','ماي','جوان','جويلية','أوت','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
         ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']],
 monthsShort:[['جانف','فيفر','مارس','أفري','ماي','جوان','جويل','أوت','سبتم','أكتو','نوفم','ديسم'],
              ['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc']],
 dayNames:[['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],
           ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi']],
 methods:[{cash:'نقداً',cheque:'شيك',transfer:'تحويل بنكي',ccp:'CCP / بريدي موب'},
          {cash:'Espèces',cheque:'Chèque',transfer:'Virement bancaire',ccp:'CCP / BaridiMob'}],
 chqStatus:[{pending:'لم يُصرف',cashed:'صُرف',bounced:'مرفوض'},{pending:'Non encaissé',cashed:'Encaissé',bounced:'Impayé'}],
 back:['رجوع','Retour'], close:['إغلاق','Fermer'], save:['حفظ','Enregistrer'], optional:['اختياري','Facultatif'],
 err:['خطأ: {0}','Erreur : {0}'], saved:['✓ تم الحفظ','✓ Enregistré'], saving:['جاري الحفظ…','Enregistrement…'],
 continue:['متابعة','Continuer'], done:['تم','Terminé'], yes:['نعم','Oui'], empty:['فارغ','Vide'],
 listSep:['، ',', '], numPrefix:[' رقم ',' n° '], days:['{0} يوم','{0} j'],
 language:['اللغة','Langue'], storageFull:['⚠ الذاكرة ممتلئة','⚠ Mémoire pleine'],
 loadFail:['تعذر التحميل: {0}','Chargement impossible : {0}'],

 // ---------- landing / auth ----------
 landP:['كل سلعة تصل وكل دينار تدفعه — مسجّل، موقّع، ومؤكَّد من المورد على واتساب. <b>لا نزاع بعد اليوم.</b>',
        'Chaque livraison reçue et chaque dinar payé — enregistré, signé et confirmé par le fournisseur sur WhatsApp. <b>Fini les litiges.</b>'],
 feat1:['صوّر الفاتورة ويُقرأ المبلغ وحده','Photographiez la facture, le montant est lu tout seul'],
 feat2:['توقيع السائق على الهاتف','Signature du livreur sur le téléphone'],
 feat3:['وصل واتساب ورابط كشف للمورد','Reçu WhatsApp et relevé en ligne pour le fournisseur'],
 feat4:['إحصائيات وخطة سيولة','Statistiques et plan de trésorerie'],
 tryDemo:['جرّب الآن ببيانات مثال','Essayer avec des données exemple'],
 loginCreate:['دخول / إنشاء حساب محلي','Connexion / créer le compte du magasin'],
 contactUs:['لفتح حسابك تواصل معنا','Pour ouvrir votre compte, contactez-nous'], contactWa:['تواصل معنا على واتساب','Nous contacter sur WhatsApp'],
 contactMsg:['السلام عليكم، أريد فتح حساب في تطبيق خلاص لمحلي.','Bonjour, je souhaite ouvrir un compte Khlass pour mon magasin.'],
 demoRibbon:['نسخة تجريبية ببيانات مثال · اضغط هنا لبدء حسابك الحقيقي','Version démo avec données exemple · touchez ici pour créer votre vrai compte'],
 tabLogin:['دخول','Connexion'], tabNew:['محل جديد','Nouveau magasin'], tabJoin:['انضمام برمز','Rejoindre'],
 yourName:['اسمك','Votre nom'], namePh:['الاسم','Nom'], shopName:['اسم المحل','Nom du magasin'], shopPh:['سوبرماركت …','Supérette …'],
 city:['المدينة','Ville'], inviteCode:['رمز الدعوة (6 أرقام)','Code d’invitation (6 chiffres)'], phone:['رقم الهاتف','Numéro de téléphone'],
 pw:['كلمة السر','Mot de passe'], pwPh:['6 أحرف على الأقل','6 caractères minimum'],
 btnLogin:['دخول','Se connecter'], btnCreate:['إنشاء حساب المحل','Créer le compte du magasin'], btnJoin:['انضمام','Rejoindre'],
 backArrow:['← رجوع','← Retour'],
 errConfirm:['فعّل الحساب أولاً (أوقف تأكيد البريد في Supabase)','Activez d’abord le compte (désactivez la confirmation e-mail dans Supabase)'],
 errBadCode:['الرمز غير صحيح أو منتهي','Code incorrect ou expiré'], errLogin:['رقم الهاتف أو كلمة السر خطأ','Numéro ou mot de passe incorrect'],
 hello:['أهلاً 👋','Bienvenue 👋'], notLinked:['حسابك جاهز لكنه غير مربوط بمحل بعد.','Votre compte est prêt mais n’est encore lié à aucun magasin.'],
 shopNew:['اسم المحل (لإنشاء محل جديد)','Nom du magasin (pour en créer un)'], orCode:['أو رمز دعوة','Ou code d’invitation'], myShop:['محلي','Mon magasin'],
 startRealTitle:['بدء الحساب الحقيقي','Créer le vrai compte'],
 startRealP:['النسخة الحقيقية تحفظ البيانات في السحابة، يستعملها المالك والكاشير معاً، وتُرسل للمورد رابط كشف حقيقياً.<br><br>تُفعَّل بعد ربط قاعدة البيانات (Supabase) — تواصل مع مزوّد الخدمة.',
             'La vraie version enregistre les données dans le cloud, est utilisée à la fois par le propriétaire et le caissier, et envoie au fournisseur un vrai lien de relevé.<br><br>Elle s’active après connexion de la base de données (Supabase) — contactez votre prestataire.'],
 backToStart:['العودة لصفحة البداية','Retour à l’accueil'],

 // ---------- nav / home ----------
 navHome:['الرئيسية','Accueil'], navSups:['الموردون','Fournisseurs'], navAdd:['إضافة','Ajouter'], navCheques:['الشيكات','Chèques'], navMore:['المزيد','Plus'],
 disputeTitle:['{0} يعترض على الرصيد','{0} conteste le solde'], noNote:['بدون ملاحظة','Sans remarque'],
 overdueN:[n=>n+' فاتورة متأخرة عن موعد السداد',n=>pl(n,'facture en retard','factures en retard')+' de paiement'],
 totalX:['المجموع {0}','Total {0}'],
 chqSoonN:[n=>n+' شيك يُصرف خلال 7 أيام',n=>pl(n,'chèque à encaisser','chèques à encaisser')+' sous 7 jours'],
 ensureFunds:['تأكد أن في الحساب {0}','Prévoyez {0} sur le compte'],
 overLimitN:[n=>n+' مورد تجاوز سقف الدين',n=>pl(n,'fournisseur a dépassé','fournisseurs ont dépassé')+' le plafond'],
 voiceInput:['إدخال بالصوت','Saisie vocale'],
 totalOwed:['مجموع ما عليك للموردين','Total dû aux fournisseurs'],
 purchasesOf:['مشتريات {0}','Achats de {0}'], paidThisMonth:['دفعت هذا الشهر','Payé ce mois-ci'],
 need7:['تحتاج خلال 7 أيام','À prévoir sous 7 jours'], need30:['تحتاج خلال 30 يوماً','À prévoir sous 30 jours'],
 buysPays:['المشتريات والدفعات','Achats et paiements'], allStats:['كل الإحصائيات','Toutes les stats'],
 debtAge:['أعمار الديون','Ancienneté des dettes'], topBal:['أكبر الأرصدة','Plus gros soldes'], allSups:['كل الموردين','Tous les fournisseurs'],
 addFirstSup:['أضف أول مورد','Ajoutez votre premier fournisseur'], recentOps:['آخر العمليات','Dernières opérations'],
 noOps:['لا توجد عمليات بعد','Aucune opération pour l’instant'], goodsIn:['سلع واردة','Marchandises reçues'], paymentsL:['دفعات','Paiements'],
 ageL:[['أقل من 30 يوم','30 – 60 يوم','60 – 90 يوم','أكثر من 90 يوم'],['Moins de 30 j','30 – 60 j','60 – 90 j','Plus de 90 j']],
 nLate:['{0} متأخرة','{0} en retard'], disputePill:['اعتراض','Contestation'], settled:['مسدد ✓','Soldé ✓'],
 overLimit:['فوق السقف','Au-dessus du plafond'], youOwe:['عليك','À payer'],
 payTitle:['دفعة {0}','Paiement · {0}'], returnT:['مرتجع','Retour'], goods:['سلعة','Facture'],
 bouncedPill:['شيك مرفوض','Chèque impayé'], notCashed:['لم يُصرف','Non encaissé'], voidedPill:['ملغاة','Annulée'], balanceN:['الرصيد {0}','Solde {0}'],

 // ---------- suppliers ----------
 supCount:[n=>n+' مورد',n=>pl(n,'fournisseur','fournisseurs')], newSup:['مورد جديد','Nouveau fournisseur'],
 searchSup:['ابحث عن مورد…','Rechercher un fournisseur…'],
 sortBal:['الأكبر رصيداً','Plus gros solde'], sortOd:['المتأخرة','En retard'], sortLast:['آخر حركة','Dernier mouvement'],
 noSupMatch:['لا يوجد مورد بهذا الاسم','Aucun fournisseur à ce nom'], addSupBtn:['+ إضافة مورد','+ Ajouter un fournisseur'],
 notFound:['غير موجود','Introuvable'], openingBal:['رصيد سابق','Solde antérieur'], beforeApp:['قبل بدء التطبيق','Avant le début de l’appli'],
 noMoves:['لا توجد حركات بعد','Aucun mouvement pour l’instant'], noRef:['بدون رقم','Sans n°'],
 billPaid:['مسددة','Payée'], lateDays:['متأخرة {0} يوم','En retard de {0} j'], partial:['مسددة جزئياً','Payée en partie'], unpaid:['غير مسددة','Non payée'],
 paidOf:['دُفع {0} من {1}','Payé {0} sur {1}'], remaining:['باقي {0}','Reste {0}'], noBills:['لا توجد فواتير','Aucune facture'],
 fifoNote:['الدفعات تُوزَّع تلقائياً على الفواتير الأقدم أولاً، إلا إذا حددت فاتورة معينة.','Les paiements sont imputés automatiquement aux factures les plus anciennes, sauf si vous choisissez une facture précise.'],
 ackOk:['✓ أكّد الرصيد','✓ Solde confirmé'], ackNo:['⚠ اعترض','⚠ Contesté'], balThen:['الرصيد وقتها: {0}','Solde à ce moment : {0}'],
 noAcks:['لم يفتح المورد رابط الكشف بعد.<br>أرسل له الرابط ليؤكد الرصيد.','Le fournisseur n’a pas encore ouvert le relevé.<br>Envoyez-lui le lien pour qu’il confirme le solde.'],
 edit:['تعديل','Modifier'], balOwed:['الرصيد المتبقي عليك','Solde restant dû'], balCredit:['رصيد لصالحك','Solde en votre faveur'],
 overdue:['متأخر','En retard'], totalPurch:['مجموع المشتريات','Total des achats'], supDisputes:['المورد يعترض على الرصيد','Le fournisseur conteste le solde'],
 actGoods:['سلعة','Livraison'], actPay:['دفعة','Paiement'], actLink:['رابط الكشف','Relevé en ligne'],
 tabLed:['كل الحركات','Mouvements'], tabBills:['الفواتير','Factures'], tabAcks:['تأكيدات المورد','Confirmations'],

 // ---------- cheques ----------
 cheques:['الشيكات','Chèques'], pendingAmt:['المعلّقة: {0}','En attente : {0}'], chequeN:['شيك {0}','Chèque {0}'],
 cashedOk:['صُرف ✓','Encaissé ✓'], rejected:['مرفوض','Impayé'], dueSince:['استحق منذ {0} يوم','Échu depuis {0} j'],
 todayL:['اليوم','Aujourd’hui'], inDays:['بعد {0} يوم','Dans {0} j'],
 thisWeek:['تُصرف هذا الأسبوع','À encaisser cette semaine'], pendingCount:['عدد الشيكات المعلّقة','Chèques en attente'],
 tabPending:['لم تُصرف بعد','Non encaissés'], tabDone:['صُرفت / مرفوضة','Encaissés / impayés'], noCheques:['لا توجد شيكات هنا','Aucun chèque ici'],
 chqHint:['اضغط على الشيك لتعليمه «صُرف» أو «مرفوض». الشيك المرفوض يرجع مبلغه إلى رصيد المورد تلقائياً.',
          'Touchez un chèque pour le marquer « encaissé » ou « impayé ». Le montant d’un chèque impayé revient automatiquement au solde du fournisseur.'],

 // ---------- stats ----------
 stats:['الإحصائيات','Statistiques'],
 lastN:[n=>n===1?'آخر شهر':n===12?'آخر سنة':'آخر '+n+' أشهر',n=>n===1?'Dernier mois':n===12?'Dernière année':n+' derniers mois'],
 rangeL:[n=>n===1?'شهر':n===12?'سنة':n+' أشهر',n=>n===12?'1 an':n+' mois'],
 totalPays:['مجموع الدفعات','Total des paiements'], avgDelay:['متوسط مدة السداد','Délai moyen de paiement'],
 activeSups:['عدد الموردين النشطين','Fournisseurs actifs'], bySup:['المشتريات حسب المورد','Achats par fournisseur'],
 exportX:['تصدير Excel','Exporter Excel'], noData:['لا توجد بيانات','Aucune donnée'], payMethods:['طرق الدفع','Modes de paiement'],
 noPays:['لا توجد دفعات','Aucun paiement'], arrivalDays:['أيام وصول السلع','Jours de livraison'], monthByMonth:['شهراً بشهر','Mois par mois'], mbmHead:['مشتريات / دفعات','Achats / Paiements'],

 // ---------- more / team / audit ----------
 more:['المزيد','Plus'], mStats:['الإحصائيات والتقارير','Statistiques et rapports'], mTeam:['الفريق والصلاحيات','Équipe et autorisations'],
 mAudit:['سجل التعديلات (لا يُمحى)','Historique (ineffaçable)'], mExport:['تصدير كل البيانات (Excel)','Exporter toutes les données (Excel)'],
 mInstall:['تثبيت التطبيق على الهاتف','Installer l’appli sur le téléphone'], mReset:['إعادة البيانات التجريبية','Réinitialiser les données démo'],
 mStartReal:['بدء حسابي الحقيقي','Créer mon vrai compte'], logout:['تسجيل الخروج','Se déconnecter'],
 roleOwnerFull:['المالك · كل الصلاحيات','Propriétaire · tous les droits'],
 roleCashierLim:['كاشير · تسجيل السلع والدفعات فقط','Caissier · saisie des livraisons et paiements uniquement'],
 footer:['خلاص · Khlass v1.0 — دفتر الموردين الذكي','Khlass v1.0 — le carnet fournisseurs intelligent'],
 team:['الفريق','Équipe'], whoUses:['من يستعمل التطبيق','Qui utilise l’appli'], owner:['مالك','Propriétaire'], cashier:['كاشير','Caissier'],
 ownerDef:['المالك','Le propriétaire'], cashierDef:['الكاشير','Le caissier'], cashierPerms:['صلاحيات الكاشير','Droits du caissier'],
 pAdd:['تسجيل سلعة أو دفعة','Saisir une livraison ou un paiement'], pWa:['إرسال الوصل على واتساب','Envoyer le reçu sur WhatsApp'],
 pVoid:['إلغاء أو تعديل أي عملية','Annuler ou modifier une opération'], pChq:['تغيير حالة الشيكات','Changer le statut des chèques'],
 pAudit:['رؤية سجل التعديلات','Voir le journal des modifications'], inviteBtn:['+ دعوة كاشير برمز','+ Inviter un caissier par code'],
 audit:['سجل التعديلات','Historique'], auditSub:['كل عملية محفوظة: من، متى، وماذا','Chaque opération est conservée : qui, quand et quoi'],
 supplierX:['مورد: {0}','Fournisseur : {0}'], paymentW:['دفعة','Paiement'], reasonX:[' · السبب: {0}',' · Motif : {0}'],
 auditActs:[{insert:'أضاف',void:'ألغى',update:'عدّل',cashed:'علّم «صُرف» على',bounced:'علّم «مرفوض» على',wa:'أرسل وصل واتساب لـ'},
            {insert:'a ajouté',void:'a annulé',update:'a modifié',cashed:'a marqué « encaissé » :',bounced:'a marqué « impayé » :',wa:'a envoyé le reçu WhatsApp pour'}],

 // ---------- quick add / forms ----------
 whatRecord:['ماذا تريد أن تسجّل؟','Que voulez-vous enregistrer ?'],
 qGoods:['سلعة وصلت','Livraison reçue'], qGoodsS:['فاتورة / بون','Facture / bon'], qPay:['دفعة للمورد','Paiement fournisseur'],
 qPayS:['كاملة أو جزء','Total ou partiel'], qRet:['مرتجع','Retour'], qRetS:['سلعة رجعت للمورد','Marchandise rendue'],
 qVoice:['بالصوت','À la voix'], qVoiceS:['قلها بالدارجة','Dites-le simplement'],
 editSup:['تعديل المورد','Modifier le fournisseur'], fName:['اسم المورد *','Nom du fournisseur *'], fNamePh:['مثال: ملبنة الهضاب','Ex. : Laiterie des Hauts-Plateaux'],
 fPhone:['الهاتف (واتساب)','Téléphone (WhatsApp)'], fCat:['النوع','Catégorie'], fCatPh:['حليب، مشروبات، منظفات…','Lait, boissons, détergents…'],
 fTerm:['مدة السداد (أيام)','Délai de paiement (jours)'], fLimit:['سقف الدين ({0})','Plafond de dette ({0})'],
 fOpening:['رصيد سابق عليك قبل التطبيق ({0})','Solde dû avant l’appli ({0})'], addSup:['إضافة المورد','Ajouter le fournisseur'],
 retTitle:['مرتجع للمورد','Retour au fournisseur'], goodsTitle:['سلعة وصلت','Livraison reçue'], segGoods:['📦 سلعة','📦 Livraison'], segRet:['↩️ مرتجع','↩️ Retour'],
 snapInv:['صوّر الفاتورة','Photographier la facture'], snapInvS:['دليل محفوظ + قراءة المبلغ آلياً بالذكاء الاصطناعي ✨','Preuve conservée + lecture automatique du montant par IA ✨'],
 trySample:['✨ جرّب القراءة الآلية على فاتورة مثال','✨ Essayer la lecture auto sur une facture exemple'],
 fSup:['المورد *','Fournisseur *'], choose:['— اختر —','— Choisir —'], fAmount:['المبلغ ({0}) *','Montant ({0}) *'],
 fRef:['رقم الفاتورة / البون','N° de facture / bon'], fDate:['التاريخ','Date'], fDue:['موعد السداد','Échéance'], fNote:['ملاحظة','Remarque'],
 dupTitle:['هذه الفاتورة مسجلة من قبل!','Cette facture est déjà enregistrée !'], dupS:['نفس الرقم بتاريخ {0} بمبلغ {1}','Même n° le {0}, montant {1}'],
 reading:['✨ جاري قراءة الفاتورة…','✨ Lecture de la facture…'], changePhoto:['تغيير الصورة','Changer la photo'],
 aiRead:['✨ قُرئت آلياً','✨ Lue automatiquement'], conf:[' · ثقة {0}%',' · confiance {0} %'], reviewNums:['راجع الأرقام قبل الحفظ','Vérifiez les chiffres avant d’enregistrer'],
 aiFail:['تعذّرت القراءة الآلية — أدخل المبلغ يدوياً','Lecture automatique impossible — saisissez le montant'],
 aiLiveOnly:['القراءة الآلية تعمل في الحساب الحقيقي — جرّب زر «فاتورة مثال»','La lecture auto fonctionne avec un vrai compte — essayez « facture exemple »'],
 retSaved:['✓ سُجّل المرتجع','✓ Retour enregistré'], goodsSaved:['✓ سُجّلت السلعة · الرصيد الجديد {0}','✓ Livraison enregistrée · nouveau solde {0}'],
 fPaid:['المبلغ المدفوع ({0}) *','Montant payé ({0}) *'], fMethod:['طريقة الدفع','Mode de paiement'], fChqNo:['رقم الشيك','N° du chèque'], fBank:['البنك','Banque'],
 fChqDue:['تاريخ صرف الشيك','Date d’encaissement du chèque'], fAlloc:['تُخصم من','Imputer sur'], fifoAuto:['الفواتير الأقدم أولاً (تلقائي)','Factures les plus anciennes (auto)'],
 fReceiver:['اسم المستلم','Nom du réceptionnaire'], fReceiverPh:['السائق / المندوب','Chauffeur / représentant'],
 fSig:['توقيع المستلم على الشاشة ✍️','Signature du réceptionnaire à l’écran ✍️'], sigHint:['يوقّع السائق هنا بإصبعه كدليل على الاستلام','Le chauffeur signe ici avec le doigt comme preuve de réception'],
 clear:['مسح','Effacer'], receiptPhoto:['صورة الوصل (اختياري)','Photo du reçu (facultatif)'], receiptPhotoS:['وصل موقّع من المورد أو صورة الشيك','Reçu signé par le fournisseur ou photo du chèque'],
 savePay:['حفظ الدفعة','Enregistrer le paiement'], curBal:['الرصيد الحالي عليك','Solde actuel dû'], payAll:['تسديد الكل','Tout payer'],
 enterChq:['أدخل رقم الشيك','Saisissez le n° du chèque'], paySaved:['تم تسجيل الدفعة','Paiement enregistré'],
 remBal:['الرصيد المتبقي','Solde restant'], receiver:['المستلم','Réceptionnaire'], signature:['التوقيع','Signature'], signedOk:['✓ موقّع','✓ Signé'],
 sendNowHint:['أرسل الوصل للمورد الآن: تبقى رسالة مكتوبة عند الطرفين ولا مجال للنزاع.','Envoyez le reçu au fournisseur maintenant : une trace écrite des deux côtés, aucun litige possible.'],
 sendReceiptWa:['إرسال الوصل على واتساب','Envoyer le reçu sur WhatsApp'], resendReceiptWa:['إعادة إرسال الوصل على واتساب','Renvoyer le reçu sur WhatsApp'],
 copied:['✓ نُسخ الرابط','✓ Lien copié'], copyManual:['انسخ الرابط يدوياً','Copiez le lien manuellement'],

 // ---------- WhatsApp messages ----------
 chqInfo:[(no,due)=>' رقم '+no+(due?' يُصرف '+due:''),(no,due)=>' n° '+no+(due?', encaissable le '+due:'')],
 waReceipt:[o=>`✅ *وصل دفع* — ${o.shop}\n\nالمورد: ${o.sup}\nالمبلغ: *${o.amount}* (${o.method}${o.chq})\nالتاريخ: ${o.date}${o.receiver?'\nاستلمه: '+o.receiver+(o.signed?' (موقّع ✍️)':''):''}\n\nالرصيد المتبقي: *${o.bal}*\n\nكشف الحساب الكامل وتأكيد الرصيد:\n${o.link}\n\n_مُرسل عبر تطبيق خلاص_`,
            o=>`✅ *Reçu de paiement* — ${o.shop}\n\nFournisseur : ${o.sup}\nMontant : *${o.amount}* (${o.method}${o.chq})\nDate : ${o.date}${o.receiver?'\nReçu par : '+o.receiver+(o.signed?' (signé ✍️)':''):''}\n\nSolde restant : *${o.bal}*\n\nRelevé complet et confirmation du solde :\n${o.link}\n\n_Envoyé via l’appli Khlass_`],
 waStmt:[o=>`السلام عليكم ${o.sup} 👋\nهذا كشف حسابكم لدى *${o.shop}* محدّث إلى اليوم ${o.date}:\n\nالرصيد: *${o.bal}*\n\nتفاصيل كل الفواتير والدفعات، ويمكنكم تأكيد الرصيد بضغطة:\n${o.link}`,
         o=>`Bonjour ${o.sup} 👋\nVoici votre relevé de compte chez *${o.shop}*, à jour au ${o.date} :\n\nSolde : *${o.bal}*\n\nLe détail de toutes les factures et paiements — vous pouvez confirmer le solde en un clic :\n${o.link}`],
 inviteMsg:[o=>`مرحباً 👋 انضم إلى دفتر الموردين لـ ${o.shop} على تطبيق خلاص:\n1) افتح ${o.link}\n2) اختر «انضمام برمز»\n3) أدخل الرمز: ${o.code}`,
            o=>`Bonjour 👋 Rejoignez le carnet fournisseurs de ${o.shop} sur l’appli Khlass :\n1) Ouvrez ${o.link}\n2) Choisissez « Rejoindre »\n3) Saisissez le code : ${o.code}`],
 stmtLinkTitle:['رابط كشف الحساب','Lien du relevé de compte'],
 stmtLinkP:['يفتح المورد هذا الرابط من هاتفه (بدون تثبيت أي شيء) ويرى <b>كل الفواتير والدفعات</b> والرصيد، ثم يضغط <b>«أؤكد الرصيد»</b> أو <b>«عندي اعتراض»</b> — وتصلك إجابته هنا.',
            'Le fournisseur ouvre ce lien sur son téléphone (sans rien installer) et voit <b>toutes les factures et paiements</b> et le solde, puis touche <b>« Je confirme le solde »</b> ou <b>« J’ai une contestation »</b> — sa réponse vous arrive ici.'],
 sendWa:['إرسال على واتساب','Envoyer sur WhatsApp'], previewSup:['👁️ معاينة ما سيراه المورد','👁️ Aperçu côté fournisseur'], copyLink:['نسخ الرابط','Copier le lien'],
 rotateBtn:['إلغاء الرابط القديم وإنشاء رابط جديد','Révoquer l’ancien lien et en créer un nouveau'],
 newLinkQ:['رابط جديد؟','Nouveau lien ?'], oldStops:['سيتوقف الرابط القديم عن العمل نهائياً.','L’ancien lien cessera définitivement de fonctionner.'],
 yesNew:['نعم، أنشئ رابطاً جديداً','Oui, créer un nouveau lien'], newLinkOk:['✓ رابط جديد','✓ Nouveau lien'],

 // ---------- entry details ----------
 payDetails:['تفاصيل الدفعة','Détail du paiement'], retDetails:['تفاصيل المرتجع','Détail du retour'], goodsDetails:['تفاصيل السلعة','Détail de la livraison'],
 voidedOp:['عملية ملغاة','Opération annulée'], kMethod:['الطريقة','Mode'], kRef:['رقم الفاتورة','N° de facture'], kCashDate:['تاريخ الصرف','Date d’encaissement'],
 kChqStatus:['حالة الشيك','Statut du chèque'], kBy:['سجّلها','Saisi par'], kRead:['القراءة','Lecture'], aiReadV:['✨ آلياً بالذكاء الاصطناعي','✨ Automatique par IA'],
 kWa:['وصل واتساب','Reçu WhatsApp'], waSentAt:['✓ أُرسل {0}','✓ Envoyé le {0}'], notSent:['لم يُرسل','Non envoyé'],
 receiverSig:['توقيع المستلم','Signature du réceptionnaire'], cashedBtn:['✓ صُرف','✓ Encaissé'], rejectedBtn:['✕ مرفوض','✕ Impayé'],
 voidThis:['إلغاء هذه العملية','Annuler cette opération'],
 voidHint:['المبالغ لا تُعدّل ولا تُحذف — الإلغاء يبقى ظاهراً في السجل مع السبب.','Les montants ne se modifient ni ne se suppriment — l’annulation reste visible dans le journal avec son motif.'],
 receiptImg:['صورة الوصل','Photo du reçu'], invoiceImg:['صورة الفاتورة','Photo de la facture'],
 chqCashedT:['✓ الشيك صُرف','✓ Chèque encaissé'], chqBouncedT:['الشيك مرفوض — رجع المبلغ إلى رصيد المورد','Chèque impayé — le montant revient au solde du fournisseur'],
 voidTitle:['إلغاء العملية','Annuler l’opération'], voidReasonP:['سبب الإلغاء (يبقى محفوظاً في السجل):','Motif de l’annulation (conservé dans le journal) :'],
 voidPh:['مثال: سُجّلت مرتين بالخطأ','Ex. : saisie deux fois par erreur'], confirmVoid:['تأكيد الإلغاء','Confirmer l’annulation'],
 writeReason:['اكتب السبب','Indiquez le motif'], voidedT:['أُلغيت العملية','Opération annulée'],
 supReply:['رد المورد','Réponse du fournisseur'], ackConfirmed:['{0} أكّد الرصيد','{0} a confirmé le solde'], balInBook:['الرصيد في دفترك','Solde dans votre carnet'],
 ackTip:['نصيحة: افتح «الفواتير» وقارنها مع كشف المورد سطراً بسطر. كل فاتورة لها صورة، وكل دفعة لها توقيع ووصل واتساب.',
         'Conseil : ouvrez « Factures » et comparez ligne par ligne avec le relevé du fournisseur. Chaque facture a sa photo, chaque paiement sa signature et son reçu WhatsApp.'],
 openSup:['فتح حساب المورد','Ouvrir le compte du fournisseur'],

 // ---------- PDF statement ----------
 stmtTitle:['كشف حساب المورد','Relevé de compte fournisseur'], asOf:['بتاريخ {0}','Au {0}'], thDesc:['البيان','Libellé'],
 thDebit:['مدين (سلع)','Débit (marchandises)'], thCredit:['دائن (دفعات)','Crédit (paiements)'], thBal:['الرصيد','Solde'],
 takenBy:[' — استلمها {0}',' — reçu par {0}'], pRet:['مرتجع {0}','Retour {0}'], pInv:['فاتورة {0}','Facture {0}'], finalBal:['الرصيد النهائي: {0}','Solde final : {0}'],
 printFoot:['أُنشئ بواسطة تطبيق خلاص · Khlass — كل عملية مسجلة بتاريخها ومن سجّلها.','Généré par l’appli Khlass — chaque opération est enregistrée avec sa date et son auteur.'],

 // ---------- voice ----------
 vPress:['اضغط وقل مثلاً:','Touchez et dites par exemple :'],
 vEx1:['«عطيت لملبنة الهضاب 30 ألف كاش»','« J’ai payé Laiterie des Hauts-Plateaux 30 mille en espèces »'],
 vEx2:['«جابلي مورد المشروبات سلعة بـ 85 ألف»','« Boissons Atlas m’a livré pour 85 mille »'],
 vTapMic:['اضغط على الميكروفون','Touchez le micro'], vNoMic:['الميكروفون غير متاح في هذا المتصفح — اكتب الجملة','Micro indisponible dans ce navigateur — tapez la phrase'],
 vOrType:['أو اكتب الجملة','Ou tapez la phrase'], vTypePh:['عطيت لمورد الحليب 30 ألف كاش','J’ai payé le fournisseur de lait 30 mille en espèces'],
 vOp:['العملية','Opération'], vPay:['💸 دفعة','💸 Paiement'], vRet:['↩️ مرتجع','↩️ Retour'], vGoods:['📦 سلعة','📦 Livraison'],
 vSup:['المورد','Fournisseur'], vUnknown:['لم أتعرف عليه','Non reconnu'], vAmount:['المبلغ','Montant'], vOk:['✓ صحيح، أكمل','✓ C’est juste, continuer'],
 vListening:['🎙️ أسمعك…','🎙️ Je vous écoute…'], vAllow:['اسمح للتطبيق باستعمال الميكروفون','Autorisez l’accès au micro'],
 vRetry:['لم أسمع جيداً، أعد المحاولة أو اكتب','Je n’ai pas bien entendu, réessayez ou tapez'],
 vMillion:['({0} مليون سنتيم = {1})','({0} million(s) de centimes = {1})'], vMilliard:['({0} مليار سنتيم = {1})','({0} milliard(s) de centimes = {1})'],

 // ---------- invite / export / install / realtime ----------
 inviteTitle:['رمز دعوة الكاشير','Code d’invitation caissier'], inviteValid:['صالح لمدة 7 أيام ولشخص واحد فقط','Valable 7 jours, pour une seule personne'],
 sendCodeWa:['إرسال الرمز على واتساب','Envoyer le code sur WhatsApp'],
 csvHead:[['النوع','التاريخ','المورد','رقم الفاتورة','المبلغ','الطريقة','رقم الشيك','تاريخ الصرف','حالة الشيك','المستلم','سجّلها','ملغاة','سبب الإلغاء'],
          ['Type','Date','Fournisseur','N° facture','Montant','Mode','N° chèque','Date encaissement','Statut chèque','Réceptionnaire','Saisi par','Annulée','Motif annulation']],
 csvSumHead:[['المورد','الرصيد','متأخر','مجموع المشتريات'],['Fournisseur','Solde','En retard','Total achats']],
 exported:['✓ تم التصدير','✓ Exporté'],
 installTitle:['تثبيت التطبيق','Installer l’appli'],
 installHow:['<b>أندرويد (Chrome):</b> القائمة ⋮ ← «إضافة إلى الشاشة الرئيسية».<br><b>آيفون (Safari):</b> زر المشاركة ⬆️ ← «إضافة إلى الشاشة الرئيسية».',
             '<b>Android (Chrome) :</b> menu ⋮ → « Ajouter à l’écran d’accueil ».<br><b>iPhone (Safari) :</b> bouton Partager ⬆️ → « Sur l’écran d’accueil ».'],
 resetP:['ستُحذف كل التعديلات وتعود بيانات المثال.','Toutes les modifications seront effacées et les données exemple restaurées.'], yesReset:['نعم، أعدها','Oui, réinitialiser'],
 rtPay:['💸 {0} سجّل دفعة {1} لـ {2}','💸 {0} a enregistré un paiement de {1} pour {2}'], rtGoods:['📦 سلعة جديدة {0} من {1}','📦 Nouvelle livraison de {0} — {1}'],

 // ---------- supplier statement page (statement.html) ----------
 stTitle:['كشف الحساب · خلاص','Relevé de compte · Khlass'], stLoading:['جاري تحميل كشف الحساب…','Chargement du relevé…'],
 stInvalid:['الرابط غير صالح أو منتهي','Lien invalide ou expiré'], stAskNew:['اطلب من المحل رابطاً جديداً.','Demandez un nouveau lien au magasin.'],
 stAt:['كشف حساب لدى','Relevé de compte chez'], stDue:['الرصيد المستحق لكم','Solde qui vous est dû'], stCredit:['رصيد لصالح المحل','Solde en faveur du magasin'],
 stUpdated:['محدّث إلى {0}','À jour au {0}'],
 stDemo:['👀 معاينة تجريبية — في النسخة الحقيقية يحمل الرابط بيانات محدّثة مباشرة.','👀 Aperçu démo — dans la vraie version, le lien affiche des données à jour en direct.'],
 stGoods:['مجموع السلع','Total des marchandises'], stPaid:['مجموع الدفعات المستلمة','Total des paiements reçus'], stPendChq:['منها شيكات لم تُصرف','Dont chèques non encaissés'],
 stLastReply:['آخر رد منكم: <b>{0}</b> بتاريخ {1}','Votre dernière réponse : <b>{0}</b> le {1}'], stConfirm:['✓ تأكيد','✓ Confirmation'], stDispute:['⚠ اعتراض','⚠ Contestation'],
 stMatchQ:['هل هذا الرصيد مطابق لدفتركم؟','Ce solde correspond-il à votre carnet ?'], stReplyGoes:['ردكم يصل للمحل مباشرة ويُحفظ مع التاريخ.','Votre réponse arrive directement au magasin, avec la date.'],
 stYes:['✓ نعم، أؤكد الرصيد {0}','✓ Oui, je confirme le solde de {0}'], stNo:['✕ عندي اعتراض','✕ J’ai une contestation'], stAll:['كل الحركات','Tous les mouvements'],
 stSigned:[' ✍️ موقّعة',' ✍️ signé'], stCashOn:['يُصرف {0}','Encaissable le {0}'], stPdf:['📄 تحميل الكشف PDF','📄 Télécharger le relevé PDF'],
 stFoot:['كشف مُرسل عبر <b>خلاص</b> — دفتر الموردين الذكي','Relevé envoyé via <b>Khlass</b> — le carnet fournisseurs intelligent'],
 stTry:['جرّب خلاص لمحلك مجاناً ←','Essayez Khlass gratuitement pour votre magasin →'],
 stDiffQ:['ما هو الفرق حسب دفتركم؟','Quelle est la différence selon votre carnet ?'], stDiffEx:['مثال: فاتورة ناقصة، دفعة غير مستلمة، مبلغ مختلف…','Ex. : facture manquante, paiement non reçu, montant différent…'],
 stDetails:['اكتب التفاصيل','Écrivez les détails'], stSendDispute:['إرسال الاعتراض','Envoyer la contestation'],
 stDemoReply:['هكذا سيصل ردكم للمحل','Voilà comment votre réponse arrivera au magasin'], stDemoNoSend:['في النسخة التجريبية لا يُرسل شيء.','En version démo, rien n’est envoyé.'],
 stThanks:['شكراً، تم تأكيد الرصيد','Merci, le solde est confirmé'], stDisputeSent:['وصل اعتراضكم للمحل','Votre contestation a été transmise au magasin'],
 stSavedToday:['سجّل الرد بتاريخ اليوم.','Réponse enregistrée à la date d’aujourd’hui.'], stSendFail:['تعذر الإرسال، حاول لاحقاً','Envoi impossible, réessayez plus tard'],
 stNetFail:['تعذر الإرسال، تحقق من الاتصال','Envoi impossible, vérifiez la connexion'],

 // ---------- phase 1: shop activation, subscription, devices (index.html) ----------
 gatePendingT:['حسابك في انتظار التفعيل','Votre compte attend l’activation'],
 gatePendingP:['شكراً لتسجيل محلك «{0}». سنفعّل حسابك بعد التواصل معك. راسلنا على واتساب لتسريع التفعيل.','Merci d’avoir inscrit votre magasin « {0} ». Nous activerons votre compte après vous avoir contacté. Écrivez-nous sur WhatsApp pour accélérer l’activation.'],
 gateSuspendedT:['حساب المحل موقوف','Le compte du magasin est suspendu'],
 gateSuspendedP:['بياناتك محفوظة ولم يُحذف شيء. تواصل معنا لإعادة تفعيل الحساب.','Vos données sont conservées, rien n’a été supprimé. Contactez-nous pour réactiver le compte.'],
 gateCheck:['تحقق مرة أخرى','Vérifier à nouveau'], gateWa:['راسلنا على واتساب','Écrivez-nous sur WhatsApp'],
 waActivate:[o=>`السلام عليكم، سجّلت محلي «${o.shop}» في تطبيق خلاص وأريد تفعيل الحساب.${o.phone?' هاتفي: '+o.phone:''}`,o=>`Bonjour, j’ai inscrit mon magasin « ${o.shop} » sur Khlass et je souhaite activer le compte.${o.phone?' Mon téléphone : '+o.phone:''}`],
 waRenew:[o=>`السلام عليكم، أريد تجديد اشتراك محلي «${o.shop}» في تطبيق خلاص.`,o=>`Bonjour, je souhaite renouveler l’abonnement Khlass de mon magasin « ${o.shop} ».`],
 expiredT:['انتهى اشتراكك في {0}','Votre abonnement a expiré le {0}'],
 expiredP:['التطبيق الآن للقراءة فقط. بياناتك محفوظة كاملة.','L’appli est en lecture seule. Toutes vos données sont conservées.'],
 renew:['جدّد اشتراكك','Renouveler'], readOnly:['التطبيق للقراءة فقط — جدّد اشتراكك','Lecture seule — renouvelez votre abonnement'],
 expiringSoon:[n=>n===0?'اشتراكك ينتهي اليوم':'اشتراكك ينتهي بعد '+n+' أيام',n=>n===0?'Votre abonnement expire aujourd’hui':'Votre abonnement expire dans '+n+' jour'+(n>1?'s':'')],
 subTitle:['الاشتراك','Abonnement'], subActiveUntil:['مفعّل حتى {0}','Actif jusqu’au {0}'], subExpired:['منتهي منذ {0}','Expiré depuis le {0}'],
 planL:[{trial:'تجريبي',monthly:'شهري',yearly:'سنوي'},{trial:'Essai',monthly:'Mensuel',yearly:'Annuel'}],
 devBlockedT:['هذا الحساب مستعمل على جهازين','Ce compte est déjà utilisé sur deux appareils'],
 devBlockedP:['الحد الأقصى جهازان لكل حساب. اطلب من صاحب المحل تحرير جهاز قديم من «الفريق والصلاحيات»، أو راسلنا.','Maximum deux appareils par compte. Demandez au propriétaire de libérer un ancien appareil dans « Équipe et autorisations », ou écrivez-nous.'],
 devices:['الأجهزة المسموحة','Appareils autorisés'], devHint:['جهازان كحد أقصى لكل حساب. حرّر جهازاً ضاع أو تغيّر حتى يدخل من جهاز جديد.','Deux appareils maximum par compte. Libérez un appareil perdu ou remplacé pour se connecter depuis un nouveau.'],
 devThis:['هذا الجهاز','Cet appareil'], devLast:['آخر استعمال {0}','Dernière utilisation {0}'], devRelease:['تحرير','Libérer'],
 devReleased:['✓ حُرّر الجهاز','✓ Appareil libéré'], devNone:['لا أجهزة مسجّلة','Aucun appareil enregistré'],
 devReleaseQ:['تحرير هذا الجهاز؟','Libérer cet appareil ?'], devReleaseP:['سيُطلب تسجيل الدخول من جديد على هذا الجهاز.','Une nouvelle connexion sera demandée sur cet appareil.'],

 // ---------- phase 1: admin dashboard (admin.html) ----------
 adTitle:['لوحة المدير العام · خلاص','Administration · Khlass'], adHead:['لوحة المدير العام','Administration'],
 adDemo:['نسخة تجريبية — التغييرات على «سوبرماركت النور» تظهر في التطبيق التجريبي','Version démo — les changements sur « Supérette En-Nour » apparaissent dans l’appli démo'],
 adLogin:['دخول المدير العام','Connexion administrateur'], adNotAdmin:['هذا الحساب ليس مديراً عاماً','Ce compte n’est pas administrateur'],
 adActive:['مفعّلة','Actifs'], adPending:['في الانتظار','En attente'], adExpired:['منتهية','Expirés'], adSuspended:['موقوفة','Suspendus'],
 adExpiring7:['تنتهي خلال 7 أيام','Expirent sous 7 jours'], adMembers:['المستخدمون','Utilisateurs'], adCollectors:['المحصّلون','Collecteurs'],
 adSoon:['قريباً','Bientôt'], adPayMonths:['الدفعات المسجلة شهرياً (كل المحلات)','Paiements enregistrés par mois (tous magasins)'],
 adAll:['الكل','Tous'], adSearch:['ابحث عن محل أو هاتف…','Rechercher un magasin ou un téléphone…'], adNoShops:['لا توجد محلات هنا','Aucun magasin ici'],
 adOwner:['المالك','Propriétaire'], adUntil:['حتى {0}','Jusqu’au {0}'], adDaysLeft:[n=>n<0?'منتهٍ منذ '+(-n)+' يوم':'باقي '+n+' يوم',n=>n<0?'Expiré depuis '+(-n)+' j':'Reste '+n+' j'],
 adStatus:[{pending:'في الانتظار',active:'مفعّل',suspended:'موقوف',expired:'منتهي'},{pending:'En attente',active:'Actif',suspended:'Suspendu',expired:'Expiré'}],
 adCreated:['سُجّل {0}','Inscrit le {0}'], adUsers:['{0} مستخدم · {1} مورد','{0} utilisateur(s) · {1} fournisseur(s)'], adPaidMonth:['دفعات هذا الشهر {0}','Paiements ce mois {0}'],
 adActivate:['تفعيل / تمديد الاشتراك','Activer / prolonger l’abonnement'], adDuration:['المدة','Durée'], adEndDate:['تاريخ نهاية الاشتراك','Date de fin d’abonnement'],
 adM:[n=>n===1?'شهر':n===12?'سنة':n+' أشهر',n=>n===12?'1 an':n+' mois'], adPlan:['نوع الاشتراك','Formule'], adNote:['ملاحظة داخلية','Note interne'],
 adSaveActivate:['تفعيل حتى {0}','Activer jusqu’au {0}'], adSuspend:['إيقاف المحل','Suspendre le magasin'], adSuspendQ:['إيقاف هذا المحل؟','Suspendre ce magasin ?'],
 adSuspendP:['يصبح التطبيق مغلقاً للمحل وكل عماله. البيانات لا تُحذف ويمكن إعادة التفعيل في أي وقت.','L’appli sera fermée pour le magasin et son équipe. Les données sont conservées et la réactivation reste possible.'],
 adYesSuspend:['نعم، أوقفه','Oui, suspendre'], adActivated:['✓ فُعّل حتى {0}','✓ Activé jusqu’au {0}'], adSuspendedT:['أُوقف المحل','Magasin suspendu'],
 adContact:['مراسلة المالك','Contacter le propriétaire'], adDevicesOf:['المستخدمون وأجهزتهم','Utilisateurs et appareils'],
 adWaActivated:[o=>`السلام عليكم ${o.owner||''} 👋\nتم تفعيل حساب محلكم «${o.shop}» في تطبيق خلاص حتى ${o.until}.\nيمكنكم الدخول الآن: ${o.link}`,o=>`Bonjour ${o.owner||''} 👋\nLe compte de votre magasin « ${o.shop} » sur Khlass est activé jusqu’au ${o.until}.\nVous pouvez vous connecter : ${o.link}`],
 adLogout:['خروج','Déconnexion'], adRefresh:['تحديث','Actualiser'],

 // ---------- phase 2: collection settings (index.html) ----------
 mCollect:['إعدادات التحصيل','Réglages de l’encaissement'], csSub:['كيف ومتى يأخذ المحصّلون مالهم','Comment et quand les collecteurs sont payés'],
 csDays:['أيام التحصيل','Jours d’encaissement'], csQueueMode:['طريقة أخذ الرقم','Prise de numéro'],
 qmOnsite:['رمز QR على الباب','QR code sur la porte'], qmOnsiteD:['المحصّل يمسح عند وصوله رمزاً يتجدد كل يوم','Le collecteur scanne à son arrivée un code renouvelé chaque jour'],
 qmRemote:['حجز عن بعد','Réservation à distance'], qmRemoteD:['يحجز رقمه من أي مكان ابتداءً من ساعة تحددها','Il réserve son numéro de n’importe où à partir d’une heure fixée'],
 qmManual:['الكاشير يسجّل','Le caissier inscrit'], qmManualD:['الكاشير يسجّل المحصّلين حسب ترتيب وصولهم','Le caissier inscrit les collecteurs dans l’ordre d’arrivée'],
 csOpenTime:['بداية الحجز','Ouverture des réservations'], csPayout:['ساعة بداية الدفع','Début des paiements'],
 csLimit:['الحد الأقصى للمحصّلين في اليوم','Collecteurs maximum par jour'], csLimitHint:['إذا امتلأ الطابور يُقترح على المحصّل أقرب يوم تحصيل.','Si la file est pleine, le prochain jour d’encaissement est proposé.'],
 csCarry:['من لم يصله الدور لأن المال انتهى','Ceux non servis faute d’argent'],
 coL:[{priority_next_day:'أولوية في التحصيل القادم',normal:'يرجع للطابور العادي',ask:'أسألني عند إغلاق اليوم'},{priority_next_day:'Prioritaires au prochain encaissement',normal:'Retour dans la file normale',ask:'Me demander à la clôture'}],
 csAppts:['المواعيد','Rendez-vous'], csSlot:['مدة الموعد (دقيقة)','Durée d’un rendez-vous (min)'], csMaxAppts:['أقصى عدد مواعيد في اليوم','Rendez-vous maximum par jour'],
 csWindows:['نوافذ المواعيد','Plages de rendez-vous'], csAddWindow:['+ إضافة نافذة','+ Ajouter une plage'], csFrom:['من','De'], csTo:['إلى','À'],
 csNoWindows:['لا توجد نوافذ — لن تُتاح مواعيد.','Aucune plage — pas de rendez-vous possibles.'],
 csNotify:['أرسل «دورك قريب» عندما يبقى أمامه','Alerte « bientôt votre tour » quand il reste devant lui'],
 csGps:['تحقق من الموقع (150 م)','Vérifier la position (150 m)'], csGpsD:['يُقبل مسح الرمز فقط إذا كان المحصّل قرب المحل.','Le scan n’est accepté que près du magasin.'],
 csGpsSet:['📍 حدّد موقع المحل الآن','📍 Enregistrer la position du magasin'], csGpsOk:['✓ موقع المحل محفوظ','✓ Position du magasin enregistrée'],
 csGpsNone:['لم يُحدَّد موقع المحل بعد','Position du magasin non définie'], csGpsFail:['تعذّر تحديد الموقع — اسمح للتطبيق باستعماله','Position introuvable — autorisez l’accès à la localisation'],
 csSave:['حفظ الإعدادات','Enregistrer les réglages'], csSaved:['✓ حُفظت إعدادات التحصيل','✓ Réglages enregistrés'], csNoDays:['اختر يوماً واحداً على الأقل','Choisissez au moins un jour'],
 csBadWindow:['في نافذة مواعيد، ساعة النهاية قبل البداية','Une plage se termine avant de commencer'],
 csNext:['الطابور والمواعيد تبدأ العمل في التحديث القادم — الإعدادات تُحفظ من الآن.','La file et les rendez-vous arrivent dans la prochaine mise à jour — les réglages sont déjà enregistrés.'],

 // ---------- phase 2: supplier collection mode + collectors (index.html) ----------
 cmLabel:['طريقة التحصيل','Mode d’encaissement'],
 cmL:[{priority:'أولوية مطلقة',appointment:'بموعد',queue:'طابور'},{priority:'Priorité absolue',appointment:'Sur rendez-vous',queue:'File d’attente'}],
 cmD:[{priority:'لا يدخل الطابور: مبلغه يُحجز من ميزانية اليوم قبل الجميع',appointment:'يحجز موعداً في نوافذ المواعيد',queue:'يأخذ رقماً في طابور يوم التحصيل'},
      {priority:'Pas de file : son montant est réservé sur le budget du jour avant tous',appointment:'Il réserve un créneau dans les plages de rendez-vous',queue:'Il prend un numéro dans la file du jour'}],
 cmRank:['ترتيب الأولوية (1 = الأول)','Rang de priorité (1 = premier)'], cmRankN:['الترتيب {0}','rang {0}'],
 tabCol:['المحصّلون','Collecteurs'], colNone:['لا يوجد محصّل مرتبط بهذا المورد بعد.','Aucun collecteur lié à ce fournisseur.'],
 colInvite:['+ دعوة محصّل','+ Inviter un collecteur'], colActive:['نشط','Actif'], colBlocked:['موقوف','Bloqué'],
 colBlock:['إيقاف','Bloquer'], colUnblock:['إعادة التفعيل','Réactiver'], colBlockedT:['أُوقف المحصّل في محلك','Collecteur bloqué dans votre magasin'], colUnblockedT:['✓ أُعيد تفعيل المحصّل','✓ Collecteur réactivé'],
 colHint:['المحصّل يرى فقط مستحق هذا المورد وكشفه، للقراءة فقط. لا يحتاج اشتراكاً.','Le collecteur voit seulement le solde et le relevé de ce fournisseur, en lecture seule. Gratuit pour lui.'],
 inviteColP:['يفتح المحصّل الرابط ويسجّل برقم هاتفه وكلمة سر، فيُربط بمحلك وبهذا المورد. الرابط صالح 7 أيام ولشخص واحد.','Le collecteur ouvre le lien, s’inscrit avec son téléphone et un mot de passe, et il est lié à votre magasin et à ce fournisseur. Lien valable 7 jours, pour une seule personne.'],
 colName:['اسم المحصّل (اختياري)','Nom du collecteur (facultatif)'], colPhone:['هاتفه (واتساب)','Son téléphone (WhatsApp)'],
 colCreate:['إنشاء رابط الدعوة','Créer le lien d’invitation'], colLinkReady:['✓ رابط الدعوة جاهز — أرسله للمحصّل','✓ Lien prêt — envoyez-le au collecteur'],
 waColInvite:[o=>`السلام عليكم ${o.name||''} 👋\n«${o.shop}» يدعوك إلى تطبيق خلاص كمحصّل لـ «${o.supplier}».\nسجّل برقم هاتفك من هذا الرابط لترى المستحق والكشف وتأخذ دورك في التحصيل:\n${o.link}`,
              o=>`Bonjour ${o.name||''} 👋\n« ${o.shop} » vous invite sur l’appli Khlass comme collecteur pour « ${o.supplier} ».\nInscrivez-vous avec votre téléphone via ce lien pour voir le solde, le relevé et prendre votre tour :\n${o.link}`],
 cpOpenPortal:['أنت محصّل؟ افتح بوابة المحصّل','Vous êtes collecteur ? Ouvrez l’espace collecteur'],

 // ---------- phase 2: collector portal (collector.html) ----------
 cpTitle:['بوابة المحصّل · خلاص','Espace collecteur · Khlass'], cpHead:['بوابة المحصّل','Espace collecteur'],
 cpDemo:['نسخة تجريبية ببيانات مثال','Version démo avec données exemple'],
 cpToday:['يومي','Ma journée'], cpShops:['المحلات','Magasins'], cpMe:['حسابي','Mon compte'],
 cpInviteT:['دعوة للتحصيل','Invitation à l’encaissement'], cpInviteP:['«{0}» يدعوك كمحصّل لـ «{1}».','« {0} » vous invite comme collecteur pour « {1} ».'],
 cpInviteBad:['رابط الدعوة غير صالح أو استُعمل أو انتهى. اطلب من المحل رابطاً جديداً.','Lien invalide, déjà utilisé ou expiré. Demandez un nouveau lien au magasin.'],
 cpInviteOff:['هذا المحل غير مفعّل حالياً، لا يمكن قبول الدعوة.','Ce magasin n’est pas actif : invitation impossible pour l’instant.'],
 cpSignup:['تسجيل جديد','Nouveau compte'], cpLogin:['لدي حساب','J’ai déjà un compte'], cpCompany:['الشركة (اختياري)','Société (facultatif)'],
 cpAccept:['قبول الدعوة','Accepter l’invitation'], cpAccepted:['✓ تم ربطك بالمحل','✓ Vous êtes lié au magasin'],
 cpNoInvite:['للدخول كمحصّل تحتاج رابط دعوة من محل.','Pour entrer comme collecteur, il faut un lien d’invitation d’un magasin.'],
 cpMemberAcc:['هذا الرقم مسجّل كحساب محل. استعمل رقماً آخر كمحصّل.','Ce numéro est un compte magasin. Utilisez un autre numéro comme collecteur.'],
 cpDue:['المستحق','Montant dû'], cpPendChq:['منها شيكات لم تُصرف {0}','Dont chèques non encaissés {0}'], cpStatement:['الكشف الكامل','Relevé complet'],
 cpBlocked:['أوقفك المحل عن هذا المورد','Le magasin vous a bloqué pour ce fournisseur'], cpShopOff:['المحل غير مفعّل حالياً','Magasin inactif actuellement'],
 cpTodayYes:['اليوم يوم تحصيل','Aujourd’hui : jour d’encaissement'], cpTodayNo:['ليس يوم تحصيل اليوم','Pas d’encaissement aujourd’hui'],
 cpNextDay:['أقرب يوم تحصيل: {0}','Prochain encaissement : {0}'], cpPayAt:['الدفع يبدأ على {0}','Paiements à partir de {0}'],
 cpHowQr:['امسح رمز QR على باب المحل عند وصولك','Scannez le QR code sur la porte à votre arrivée'], cpHowRemote:['احجز رقمك من التطبيق ابتداءً من {0}','Réservez votre numéro dans l’appli à partir de {0}'],
 cpHowManual:['الكاشير يسجّلك عند وصولك','Le caissier vous inscrit à votre arrivée'],
 cpPriority:['لك أولوية: لا تحتاج طابوراً','Prioritaire : pas besoin de file'], cpAppt:['هذا المورد يعمل بالمواعيد','Ce fournisseur fonctionne sur rendez-vous'],
 cpSoon:['الطابور الرقمي والمواعيد تصل في التحديث القادم.','La file numérique et les rendez-vous arrivent dans la prochaine mise à jour.'],
 cpNoSettings:['المحل لم يحدد أيام التحصيل بعد','Le magasin n’a pas encore fixé ses jours d’encaissement'],
 cpNoLinks:['لا توجد محلات مرتبطة بك بعد. افتح رابط دعوة من محل.','Aucun magasin lié. Ouvrez un lien d’invitation d’un magasin.'],
 cpForSup:['محصّل لـ {0}','Collecteur pour {0}'], cpSaveProfile:['حفظ','Enregistrer'], cpNameReq:['الاسم','Nom']
};

// Demo data names (Arabic ⇄ French). Only exact matches are swapped on language change.
const DEMO=[
 ['ملبنة الهضاب','Laiterie des Hauts-Plateaux'],['حليب ومشتقات','Lait et dérivés'],['مشروبات الأطلس','Boissons Atlas'],['مشروبات','Boissons'],
 ['مطاحن السهول','Moulins des Plaines'],['دقيق وسميد','Farine et semoule'],['VELORA أدوات التنظيف','VELORA Entretien'],['أدوات التنظيف','Articles d’entretien'],
 ['حلويات الشرق','Confiserie de l’Est'],['حلويات وبسكويت','Confiserie et biscuits'],['زيوت المتيجة','Huiles de la Mitidja'],['زيوت ومصبرات','Huiles et conserves'],
 ['مخبزة البركة','Boulangerie El Baraka'],['خبز','Pain'],['مواد التنظيف الحديثة','Détergents Modernes'],['منظفات','Détergents'],
 ['سوبرماركت النور','Supérette En-Nour'],['سطيف','Sétif'],['صاحب المحل','Le gérant'],['كريم (الكاشير)','Karim (caissier)'],
 ['سمير','Samir'],['عبد القادر','Abdelkader'],['ياسين','Yacine'],['محمد','Mohamed'],['بلال','Bilal'],
 ['علب بسكويت منتهية الصلاحية','Boîtes de biscuits périmées'],['سُجّلت مرتين بالخطأ','Saisie deux fois par erreur'],
 ['حسب دفترنا بقي لنا 40 000 دج زيادة — فاتورة 15 أكتوبر','D’après notre carnet, il nous reste 40 000 DA de plus — facture du 15 octobre']
];

const KEY='kh_lang';
function detect(){
  try{const s=localStorage.getItem(KEY);if(s==='ar'||s==='fr')return s}catch(e){}
  const ls=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']);
  for(const l of ls){const b=String(l).slice(0,2).toLowerCase();if(b==='fr'||b==='ar')return b}
  return 'ar';
}
let LANG=detect();
function t(k,...a){
  const e=D[k];if(!e)return k;
  const v=e[LANG==='fr'?1:0];
  if(typeof v==='function')return v(...a);
  if(typeof v==='string'&&a.length)return v.replace(/\{(\d)\}/g,(_,i)=>a[i]??'');
  return v;
}
function applyDir(){const h=document.documentElement;h.lang=LANG;h.dir=LANG==='fr'?'ltr':'rtl'}
function setLang(l){if(l!=='ar'&&l!=='fr')return;LANG=l;try{localStorage.setItem(KEY,l)}catch(e){}applyDir()}
// Two-button switch. The page must define a global switchLang(lang).
function langSwitch(cls=''){
  return `<div class="lsw ${cls}" role="group" aria-label="${t('language')}"><button type="button" lang="ar" class="${LANG==='ar'?'on':''}" onclick="switchLang('ar')">عربي</button><button type="button" lang="fr" class="${LANG==='fr'?'on':''}" onclick="switchLang('fr')">Français</button></div>`;
}
function demoMap(from,to){const m={};for(const p of DEMO){const a=p[from==='fr'?1:0],b=p[to==='fr'?1:0];m[a]=b}return m}
applyDir();
window.I18N={get lang(){return LANG},get rtl(){return LANG!=='fr'},t,setLang,langSwitch,demoMap,DEMO};
})();

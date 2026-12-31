const VERSION = "5ac0d21b1748328e";
const ASSETS = ["apple-touch-icon.png","assets/adho-mukha-svanasana-C8wNmbFA.mp3","assets/adho-mukha-svanasana-CdINp6LZ.mp3","assets/adho-mukha-svanasana-Vd-c3vQf.mp3","assets/adho-mukha-vrksasana-B6-wJVuF.mp3","assets/adho-mukha-vrksasana-BPgPze2Y.mp3","assets/adho-mukha-vrksasana-Lg6gjusc.mp3","assets/adhomukhasvanasana-ChSzU_Vb.png","assets/adhomukhavrksasana-HtUOiuYm.png","assets/agnistambhasana-BiCbXtHf.mp3","assets/agnistambhasana-BuFtlwXL.mp3","assets/agnistambhasana-By14hIf7.mp3","assets/agnistambhasana-DzX5pCis.png","assets/ananda-balasana-B830roYI.mp3","assets/ananda-balasana-CRvJqv7a.mp3","assets/ananda-balasana-z4lZw1Tq.mp3","assets/anandabalasana-CuNe_0ES.png","assets/anjaneyasana%201-BDve13U0.png","assets/anjaneyasana%202-Chw1TKyd.png","assets/anjaneyasana-1-C6WmUqXQ.mp3","assets/anjaneyasana-1-D4jdtRBF.mp3","assets/anjaneyasana-1-DWiAYSfV.mp3","assets/anjaneyasana-2-Ce-3Sm34.mp3","assets/anjaneyasana-2-D2NoyF9m.mp3","assets/anjaneyasana-2-D3fkIQql.mp3","assets/anuvittasana-BHys3t3i.mp3","assets/anuvittasana-CdfJrNmY.png","assets/anuvittasana-DUWqUqC4.mp3","assets/anuvittasana-DiV91iqa.mp3","assets/apanasana-D6WtHhDp.mp3","assets/apanasana-DIaXkybZ.png","assets/apanasana-DobSdyuN.mp3","assets/apanasana-q-b_ougt.mp3","assets/ardha%20kati%20chakrasana-CxPKfWsE.png","assets/ardha-chandrasana-ARhMQEtO.mp3","assets/ardha-chandrasana-CWjypqXb.mp3","assets/ardha-chandrasana-DPwDqXeL.mp3","assets/ardha-hanumanasana-BNNZY7be.mp3","assets/ardha-hanumanasana-CCHDzSos.mp3","assets/ardha-hanumanasana-DzesUmFL.mp3","assets/ardha-kati-chakrasana-Bf3j8OR3.mp3","assets/ardha-kati-chakrasana-Dh5z7Bvp.mp3","assets/ardha-kati-chakrasana-t1-mqgMO.mp3","assets/ardha-pincha-mayurasana-B2d7UFGm.mp3","assets/ardha-pincha-mayurasana-BiQU0jyb.mp3","assets/ardha-pincha-mayurasana-M3uKb3rM.mp3","assets/ardha-salabhasana-BKGGsbbz.mp3","assets/ardha-salabhasana-BthQaWly.mp3","assets/ardha-salabhasana-CPc73Va0.mp3","assets/ardha-ustrasana-BP70OyMV.mp3","assets/ardha-ustrasana-Bx89F4Fp.mp3","assets/ardha-ustrasana-CnaA8E0i.mp3","assets/ardhachandrasana-CqhGFErm.png","assets/ardhahanumanasana-NVc6NaQl.png","assets/ardhapinchamayurasana-BO8I40_5.png","assets/ardhasalabhasana-ovoNoL-T.png","assets/ardhaustrasana-D2OX760_.png","assets/ashtanga-namaskara-OlNfa78R.mp3","assets/ashtanga-namaskara-jhCy_8Xj.mp3","assets/ashtanga-namaskara-tyOZn5w4.mp3","assets/ashtanganamaskara-ChHoHJY4.png","assets/astavakrasana-CAZxFJsX.mp3","assets/astavakrasana-D4J9mvND.png","assets/astavakrasana-DeE2mPPw.mp3","assets/astavakrasana-Dp9uofbM.mp3","assets/awkward%20pose%20utkatasana-DhOU_EPx.png","assets/baddha-konasana--LHbbXGL.mp3","assets/baddha-konasana-DFHctDXT.mp3","assets/baddha-konasana-xdlB6qQB.mp3","assets/baddha-virabhadrasana-BqHjlv_Q.mp3","assets/baddha-virabhadrasana-COG7XHr8.mp3","assets/baddha-virabhadrasana-DCMur01s.mp3","assets/baddhaVirabhadrasana-DTBHKQMd.png","assets/baddhakonasana-CauzTjfM.png","assets/bakasana-Bu6fXOgM.mp3","assets/bakasana-CPsLNU8e.mp3","assets/bakasana-CwmcuIHj.png","assets/bakasana-Dx_DiRjm.mp3","assets/balasana-BjHdGMkM.mp3","assets/balasana-D7rOM2_J.mp3","assets/balasana-Dl2AnZVW.mp3","assets/balasana-rj972gNO.png","assets/bharadvajasana-BPWz4ogF.png","assets/bharadvajasana-CdyVrJe4.mp3","assets/bharadvajasana-CqF9fqmz.mp3","assets/bharadvajasana-D4NbLn1N.mp3","assets/bharmanasana-BWWZbxyv.png","assets/bharmanasana-CSFl5j3q.mp3","assets/bharmanasana-DQ30x9DF.mp3","assets/bharmanasana-HuOK9HcJ.mp3","assets/bhujangasana-BRaL2LWf.mp3","assets/bhujangasana-CA_D0yH-.mp3","assets/bhujangasana-CJRVlnmH.mp3","assets/bhujangasana-DEkdflxQ.png","assets/bhujapidasana-CZOsBbdp.mp3","assets/bhujapidasana-D6OlEh4T.png","assets/bhujapidasana-a1XGpb3y.mp3","assets/bhujapidasana-iIj4wcTW.mp3","assets/bitilasana-BJtUaHrO.mp3","assets/bitilasana-CQ3dsGUz.mp3","assets/bitilasana-Cf6lVREB.png","assets/bitilasana-ReNCBUH4.mp3","assets/bowl_02-BU20cjkt.mp3","assets/bowl_03-D7LsJlI1.mp3","assets/camatkarasana-BYdvb66i.png","assets/camatkarasana-CTeKJ6zX.mp3","assets/camatkarasana-DUNQ7IOa.mp3","assets/camatkarasana-DxOlatPy.mp3","assets/chaturanga-dandasana-BEuOBdEd.mp3","assets/chaturanga-dandasana-Dj34XHmi.mp3","assets/chaturanga-dandasana-NVhk7gEZ.mp3","assets/chaturangaDandasana-BJCElTgs.png","assets/dandasana-BXADxmKv.mp3","assets/dandasana-CTGiPBOG.png","assets/dandasana-DPS_6CQE.mp3","assets/dandasana-DrmIPENz.mp3","assets/dandayamana-bharmanasana-BhVADj5K.mp3","assets/dandayamana-bharmanasana-D2Onk1a6.mp3","assets/dandayamana-bharmanasana-rN-LQYNo.mp3","assets/dandayamana-dhanurasana-BMwOpfl_.mp3","assets/dandayamana-dhanurasana-Bm1l2Voy.mp3","assets/dandayamana-dhanurasana-IzaUiRbm.mp3","assets/dandayamanadhanurasana-CJv6XRVt.png","assets/dandayamna-DJibu-L7.png","assets/dhanurasana-D-F-nkBX.png","assets/dhanurasana-fnU8WuTm.mp3","assets/dhanurasana-raOYdlhw.mp3","assets/dhanurasana-wvtMSbD2.mp3","assets/eka-pada-koundinyasana-BX3Kwbu-.mp3","assets/eka-pada-koundinyasana-DykEMrao.mp3","assets/eka-pada-koundinyasana-_onuxweW.mp3","assets/eka-pada-utkatasana-B-LYEw_T.mp3","assets/eka-pada-utkatasana-B8rilof9.mp3","assets/eka-pada-utkatasana-BMx8snmo.mp3","assets/ekapadakoundinyasana-BjwWYgax.png","assets/ekapadautkatasana-B__tAoWR.png","assets/garudasana-C34pSFSt.mp3","assets/garudasana-DI_U1Q0X.mp3","assets/garudasana-Dk2IJnIl.mp3","assets/garudasana-G_yuUe4O.png","assets/gomukhasana-BzWGg6cP.png","assets/gomukhasana-CBmqLkDo.mp3","assets/gomukhasana-CCoPjw_R.mp3","assets/gomukhasana-tOzysENJ.mp3","assets/halasana-CQTXIASl.png","assets/halasana-DssoMCMH.mp3","assets/halasana-dkgeuhU4.mp3","assets/halasana-vct59FRC.mp3","assets/hanumanasana-Bwwyrt29.mp3","assets/hanumanasana-CN8sPPBA.png","assets/hanumanasana-DFFbn0sb.mp3","assets/hanumanasana-lhNRRY_f.mp3","assets/hasta-uttanasana-Bo4B62l0.mp3","assets/hasta-uttanasana-DFGMFx-C.mp3","assets/hasta-uttanasana-DUttUaqt.mp3","assets/hastauttanasana-CyepQypO.png","assets/index-Drroqu3E.css","assets/index-DsJjvw75.js","assets/janu-sirsasana-9YT4Skke.mp3","assets/janu-sirsasana-C5wu6GSQ.mp3","assets/janu-sirsasana-CKyTVZHF.mp3","assets/janusirsasana-DTQ6PnER.png","assets/kapotasana-HOtPQOk8.mp3","assets/kapotasana-NO1ZoMM3.mp3","assets/kapotasana-XtWV1Xur.png","assets/kapotasana-mhsTiloX.mp3","assets/left-Cg7bgVGh.mp3","assets/left-DIxKuqas.mp3","assets/left-DoD0bVp8.mp3","assets/lolasana-C1AsXkDx.mp3","assets/lolasana-Chtr0YJo.mp3","assets/lolasana-D6Hl2DDs.mp3","assets/lolasana-DMCElKGE.png","assets/makara-adho-mukha-svanasana-B5n9fUNZ.mp3","assets/makara-adho-mukha-svanasana-CEqhF7OQ.mp3","assets/makara-adho-mukha-svanasana-DIgCnQep.mp3","assets/makaraadhomukhasvanasana-C0oafyYF.png","assets/malasana-Bjmpa4sz.mp3","assets/malasana-BptnQs3_.png","assets/malasana-CN7ehGE9.mp3","assets/malasana-DbrcKf22.mp3","assets/manrope-cyrillic-wght-normal-Dvxsihut.woff2","assets/manrope-greek-wght-normal-DL7QRZyv.woff2","assets/manrope-latin-ext-wght-normal-Ch3YOpNY.woff2","assets/manrope-latin-wght-normal-DHIcAJRg.woff2","assets/manrope-vietnamese-wght-normal-usUDDRr7.woff2","assets/marjariasana-3h7gd6Fi.png","assets/marjariasana-B5ateitc.mp3","assets/marjariasana-B9MNyVDp.mp3","assets/marjariasana-CejpgfhH.mp3","assets/matsyasana-BnCLNHkB.png","assets/matsyasana-D6NZczxW.mp3","assets/matsyasana-DqkQgv3-.mp3","assets/matsyasana-rJ1flL2V.mp3","assets/matsyendrasana-BcFZXZGE.mp3","assets/matsyendrasana-Bsh2nGlD.mp3","assets/matsyendrasana-lZFJGPx-.mp3","assets/matsyendrasana-uu3XvGbp.png","assets/natapada%20shavasana-Bw9bGI0c.png","assets/natapada-shavasana-C9MF7YuK.mp3","assets/natapada-shavasana-CDq5kNNA.mp3","assets/natapada-shavasana-CpcYmP54.mp3","assets/navasana-D3xIexab.mp3","assets/navasana-DszeuSji.mp3","assets/navasana-Dvh8b8Pg.png","assets/navasana-OACXdkqb.mp3","assets/pada-adho-mukha-svanasana-Bm2pUc43.mp3","assets/pada-adho-mukha-svanasana-CyPth4dg.mp3","assets/pada-adho-mukha-svanasana-uAo9gcZ-.mp3","assets/padaadhomukhasvanasana-D0ptpMdr.png","assets/padahastasana-9Z0ea8wt.mp3","assets/padahastasana-BnAh7neo.png","assets/padahastasana-CKGS9_SQ.mp3","assets/padahastasana-DL19ifhJ.mp3","assets/padangusthasana-CGE83HCp.png","assets/padangusthasana-Cdn937sv.mp3","assets/padangusthasana-DdIUokR6.mp3","assets/padangusthasana-_tNZS3C8.mp3","assets/parivrtta%20utkatasana-LGZ5jjxR.png","assets/parivrtta-sukhasana-D8dRCiwx.mp3","assets/parivrtta-sukhasana-D_JeQ9pe.mp3","assets/parivrtta-sukhasana-vm7O39aZ.mp3","assets/parivrtta-trikonasana-BMGMIEN-.mp3","assets/parivrtta-trikonasana-BMM3ZkSw.mp3","assets/parivrtta-trikonasana-CifLM_js.mp3","assets/parivrtta-utkatasana-CDP6ckfG.mp3","assets/parivrtta-utkatasana-DG6dBs5X.mp3","assets/parivrtta-utkatasana-DtBXSujc.mp3","assets/parivrttasukhasana-left-C-nLzF1n.png","assets/parivrttasukhasana-right-C8ubsALO.png","assets/parivrttatrikonasana-zk84eV_f.png","assets/parsva-bakasana-BrGBCHji.mp3","assets/parsva-bakasana-t5ffOA5_.mp3","assets/parsva-bakasana-ytBShYKp.mp3","assets/parsva-balasana-CDry2iCk.mp3","assets/parsva-balasana-Cv9fh-o1.mp3","assets/parsva-balasana-DRO4aJCW.mp3","assets/parsvabakasana-uW_Pg4wC.png","assets/parsvabalasana-B3jQN7lx.png","assets/parsvottanasana-CEVXqp7n.png","assets/parsvottanasana-CpxOINav.mp3","assets/parsvottanasana-DOAeQ9RK.mp3","assets/parsvottanasana-DxzoaOj3.mp3","assets/paschimottanasana-DO8fQiwm.mp3","assets/paschimottanasana-DgCkSraj.mp3","assets/paschimottanasana-XDl4u8fr.png","assets/paschimottanasana-uUhrpgE5.mp3","assets/pavanamuktasana-CaFJSz9f.mp3","assets/pavanamuktasana-Ce1ojVZ6.png","assets/pavanamuktasana-DF1I889Z.mp3","assets/pavanamuktasana-xSnkXJLq.mp3","assets/phalakasana-Bh55zVae.mp3","assets/phalakasana-C2pEHRl6.mp3","assets/phalakasana-CRSnpAAB.png","assets/phalakasana-nJGqtuBP.mp3","assets/pranamasana-C4ERKjs8.mp3","assets/pranamasana-Cs40jaBX.mp3","assets/pranamasana-ZTb4LFZo.png","assets/pranamasana-iUZp393P.mp3","assets/prasarita-padottanasana-Bwq3Uzvp.mp3","assets/prasarita-padottanasana-CkuFPHD8.mp3","assets/prasarita-padottanasana-D1texRkZ.mp3","assets/prasaritaPadottanasana-Z04cOdXR.png","assets/right-CsHYCq2g.mp3","assets/right-CsIyobj-.mp3","assets/right-zVW3J3Ec.mp3","assets/salabhasana-BoQ3Cf_M.mp3","assets/salabhasana-CMAVbtO6.mp3","assets/salabhasana-CaxmBTvD.mp3","assets/salabhasana-Y41IyWAj.png","assets/salamba-bhujangasana-6DUo-Wpb.mp3","assets/salamba-bhujangasana-CJw1hMN2.mp3","assets/salamba-bhujangasana-eCDtFX8T.mp3","assets/salambabhujangasana-Bx-n8JPM.png","assets/sarvangasana-B8hbYLAr.mp3","assets/sarvangasana-D5K-3-jE.mp3","assets/sarvangasana-Wyh_OcMS.mp3","assets/sarvangasana-Zsp6EPJr.png","assets/sasakasana--C19pRBp.mp3","assets/sasakasana--D40_4JR.mp3","assets/sasakasana-BDoI6ztM.png","assets/sasakasana-CXQudJvK.mp3","assets/setu-bandha-sarvangasana-AtqJZRGI.mp3","assets/setu-bandha-sarvangasana-BzKDorkp.mp3","assets/setu-bandha-sarvangasana-CJXdVOS5.mp3","assets/setubandhasarvangasana-ChHROH_C.png","assets/shavasana-Ddgzzw1F.mp3","assets/shavasana-Dh5DHAto.png","assets/shavasana-RuHOLeD1.mp3","assets/shavasana-d92kq3d2.mp3","assets/sirsasana-BDI2XVYr.mp3","assets/sirsasana-BvoYRQ1P.mp3","assets/sirsasana-D76ohBQ_.png","assets/sirsasana-uASBHCVS.mp3","assets/skandasana-CwMVYnCZ.mp3","assets/skandasana-Df4pAuHm.png","assets/skandasana-Du8FdAjx.mp3","assets/skandasana-dGg_c1KS.mp3","assets/sukhasana%20%E2%80%94%20cow%20face%20arms-fQaxiNVy.png","assets/sukhasana-B9eAgje9.mp3","assets/sukhasana-DAKMsCNg.mp3","assets/sukhasana-Dk53UDUf.mp3","assets/sukhasana-DkelRSM3.png","assets/sukhasana-cow-face-arms-C1pGqEq7.mp3","assets/sukhasana-cow-face-arms-GvF8tT2a.mp3","assets/supta-kapotasana-6e2OZTYb.mp3","assets/supta-kapotasana-BfOjQqgq.mp3","assets/supta-kapotasana-VSHiH4Wn.mp3","assets/supta-matsyendrasana-5k-1UDpy.mp3","assets/supta-matsyendrasana-BG43TYcM.mp3","assets/supta-matsyendrasana-D61h7-6s.mp3","assets/suptakapotasana-BazXeD5R.png","assets/suptamatsyendrasana-CxIVdE7L.png","assets/svarga-dvijasana-BPoBOoai.mp3","assets/svarga-dvijasana-BbmVyiWB.mp3","assets/svarga-dvijasana-Brv_ELTf.mp3","assets/svargaDvijasana-BtkT2phn.png","assets/tadasana-C0Wx8JAl.mp3","assets/tadasana-DMz1AcOO.mp3","assets/tadasana-DvxVVYp0.mp3","assets/tadasana-m01Tjf4b.png","assets/tittibhasana-B9icb-0I.mp3","assets/tittibhasana-BQuEFMFd.png","assets/tittibhasana-DlVQZGQm.mp3","assets/tittibhasana-g11TNMtB.mp3","assets/tri-pada-adho-mukha-svanasana-BTVMeuWi.mp3","assets/tri-pada-adho-mukha-svanasana-CtG2PBBl.mp3","assets/tri-pada-adho-mukha-svanasana-z3LaBNoL.mp3","assets/trikonasana-1zEW8Rff.mp3","assets/trikonasana-BviEoMwp.mp3","assets/trikonasana-D4lWAbLz.mp3","assets/trikonasana-DW6lR3Bp.png","assets/tripadadhomukhasvanasana-DHc-IAdR.png","assets/urdhva%20Dhanurasana-C0dHcRfA.png","assets/urdhva%20baddhanguliyasana-Cht1WIqR.png","assets/urdhva%20mukhasvanasana-CbnJl2gZ.png","assets/urdhva%20prasaritaekapadasana-BXSmJgTK.png","assets/urdhva-baddhanguliyasana-D721A3ZM.mp3","assets/urdhva-baddhanguliyasana-DPBDtwZo.mp3","assets/urdhva-baddhanguliyasana-D_4BOMoq.mp3","assets/urdhva-dhanurasana-6yUrtXUB.mp3","assets/urdhva-dhanurasana-BwMdqT8g.mp3","assets/urdhva-dhanurasana-D4EcVnmZ.mp3","assets/urdhva-mukha-svanasana-CJvpcf2u.mp3","assets/urdhva-mukha-svanasana-CK_CKtLC.mp3","assets/urdhva-mukha-svanasana-DYeIXeJc.mp3","assets/urdhva-prasarita-eka-padasana-IQd7GlMa.mp3","assets/urdhva-prasarita-eka-padasana-PA7TitQ8.mp3","assets/urdhva-prasarita-eka-padasana-z91hi2sA.mp3","assets/ustrasana-B9lGHIKN.mp3","assets/ustrasana-C9m2zCfo.png","assets/ustrasana-CjjOuovx.mp3","assets/ustrasana-_J0vyXOs.mp3","assets/utkata-konasana-C0o7i3GK.mp3","assets/utkata-konasana-DK1e4MHo.mp3","assets/utkata-konasana-fLRmRXyD.mp3","assets/utkatakonasana-oyZ9seT_.png","assets/utkatasana-B69Z8Q7R.mp3","assets/utkatasana-BaU75IVS.png","assets/utkatasana-BnMgDqns.mp3","assets/utkatasana-CeyPQegy.mp3","assets/utkatasana-awkward-BrMIcIRz.mp3","assets/utkatasana-awkward-BsD1jzQH.mp3","assets/uttana-shishosana-BEXX91yL.mp3","assets/uttana-shishosana-CAtaUl20.mp3","assets/uttana-shishosana-sdL9axsr.mp3","assets/uttanasana-BHhRYyyc.png","assets/uttanasana-DEk3Jm6e.mp3","assets/uttanasana-DxBoa74q.mp3","assets/uttanasana-_XzbrXbW.mp3","assets/uttanashishosana-DEBubWB7.png","assets/utthan-pristhasana-CvGrDMNr.mp3","assets/utthan-pristhasana-D6j2makj.mp3","assets/utthan-pristhasana-qSqBW6NM.mp3","assets/utthanpristhasana-C1WJlx2u.png","assets/utthita-hasta-padangusthasana-BrjRPrPU.mp3","assets/utthita-hasta-padangusthasana-KNXDBoMx.mp3","assets/utthita-hasta-padangusthasana-gbfygQZh.mp3","assets/utthita-parsvakonasana-BvLL_sqJ.mp3","assets/utthita-parsvakonasana-CTDlC8qD.mp3","assets/utthita-parsvakonasana-whwUJM2x.mp3","assets/utthita-tadasana--Pkt_6it.mp3","assets/utthita-tadasana-BKETIN0k.mp3","assets/utthita-tadasana-eaMVDCHk.mp3","assets/utthitaHastaPadangusthasana-C26-tGbS.png","assets/utthitaparsvakonasana-DVQw4Pp4.png","assets/utthitatadasana-DNt3eqyP.png","assets/vajrasana-B5TD2D9M.mp3","assets/vajrasana-BOWaJs8b.mp3","assets/vajrasana-C2Md7oLU.png","assets/vajrasana-mJitye2M.mp3","assets/vasisthasana%20beginner-BmW5Jb7v.png","assets/vasisthasana-B3pmv4h9.png","assets/vasisthasana-C1q5CtMq.mp3","assets/vasisthasana-D_6DwAYv.mp3","assets/vasisthasana-DosiCyUt.mp3","assets/vasisthasana-beginner-XCPfJYGu.mp3","assets/vasisthasana-beginner-hC36cmW3.mp3","assets/viparita-karani-C1iUgiba.mp3","assets/viparita-karani-Cl8XUPRh.mp3","assets/viparita-karani-DhwtaGzr.mp3","assets/viparita-virabhadrasana-DVZfae6R.mp3","assets/viparita-virabhadrasana-DmMOtCzn.mp3","assets/viparita-virabhadrasana-hIYFaBl6.mp3","assets/viparitakarani-DeN78aYx.png","assets/viparitavirabhadrasana-UeUSQ_9g.png","assets/virabhadrasana%201-C2drURZR.png","assets/virabhadrasana%202-e_Uy1_z8.png","assets/virabhadrasana%203-B2bF7ZzU.png","assets/virabhadrasana-1-BIpsMdlb.mp3","assets/virabhadrasana-1-Bd1AwYZB.mp3","assets/virabhadrasana-1-BlerQrtt.mp3","assets/virabhadrasana-2-Bp28npnL.mp3","assets/virabhadrasana-2-CQBmt_8R.mp3","assets/virabhadrasana-2-MPneg77z.mp3","assets/virabhadrasana-3-C3pDAYU8.mp3","assets/virabhadrasana-3-CgBdugEs.mp3","assets/virabhadrasana-3-MTlPouJ_.mp3","assets/vriksasana-BUdxO3vA.mp3","assets/vriksasana-BifONv8q.png","assets/vriksasana-D2QsOUek.mp3","assets/vriksasana-DMdC5tLo.mp3","index.html","manifest.webmanifest","pwa-icon-192.png","pwa-icon-512.png","pwa-icon.svg"];
const SCOPE = self.registration.scope;
const PREFIX = `yoga-pwa:${encodeURIComponent(SCOPE)}:`;
const CACHE = `${PREFIX}${VERSION}`;
const INDEX = new URL("index.html", SCOPE).href;
const assetUrls = ASSETS.map((path) => new URL(path, SCOPE).href);

async function notify(message) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
  clients
    .filter((client) => client.url.startsWith(SCOPE))
    .forEach((client) => client.postMessage(message));
}

async function fillCache(cache) {
  const missing = [];
  for (const url of assetUrls) {
    if (!(await cache.match(url))) missing.push(url);
  }
  let completed = assetUrls.length - missing.length;
  let next = 0;
  await notify({ type: "PWA_PROGRESS", completed, total: assetUrls.length });
  async function download() {
    while (next < missing.length) {
      const url = missing[next++];
      const response = await fetch(new Request(url, { cache: "reload" }));
      if (!response.ok || response.type === "opaque") {
        throw new Error(`Cannot cache ${url}: ${response.status}`);
      }
      await cache.put(url, response);
      completed += 1;
      if (completed % 12 === 0 || completed === assetUrls.length) {
        await notify({ type: "PWA_PROGRESS", completed, total: assetUrls.length });
      }
    }
  }
  // Wait for every download to settle before removing an incomplete cache.
  const results = await Promise.allSettled(Array.from({ length: 8 }, download));
  const failure = results.find((result) => result.status === "rejected");
  if (failure) throw failure.reason;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        await fillCache(cache);
      } catch (error) {
        await caches.delete(CACHE);
        await notify({ type: "PWA_FAILED" });
        throw error;
      }
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const versions = (await caches.keys()).filter((key) => key.startsWith(PREFIX));
      const previous = versions.filter((key) => key !== CACHE).at(-1);
      await Promise.all(
        versions
          .filter((key) => key !== CACHE && key !== previous)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "PWA_ACTIVATE") {
    event.waitUntil(self.skipWaiting());
  }
  if (event.data?.type === "PWA_REPAIR" && event.ports[0]) {
    event.waitUntil(
      (async () => {
        try {
          await fillCache(await caches.open(CACHE));
          event.ports[0].postMessage({ ready: true });
        } catch {
          event.ports[0].postMessage({ ready: false });
        }
      })(),
    );
  }
  if (event.data?.type === "PWA_STATUS" && event.ports[0]) {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE);
        const keys = await cache.keys();
        event.ports[0].postMessage({
          ready: keys.length === assetUrls.length && !!(await cache.match(INDEX)),
        });
      })(),
    );
  }
});

async function cachedResponse(url) {
  const current = await (await caches.open(CACHE)).match(url);
  if (current) return current;
  // Other open tabs may still refer to assets from the previous version.
  for (const key of (await caches.keys()).filter(
    (key) => key.startsWith(PREFIX) && key !== CACHE,
  )) {
    const response = await (await caches.open(key)).match(url);
    if (response) return response;
  }
  return undefined;
}

async function withRange(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const body = await response.blob();
  const size = body.size;
  const invalid = () =>
    new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  if (!match || (!match[1] && !match[2]) || !size) return invalid();
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start >= size || end < start || (!match[1] && Number(match[2]) === 0)) return invalid();
  const headers = new Headers(response.headers);
  headers.delete("Content-Encoding");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(SCOPE)) return;
  event.respondWith(
    (async () => {
      if (request.mode === "navigate") {
        return (await (await caches.open(CACHE)).match(INDEX)) ?? fetch(request);
      }
      const response = await cachedResponse(request.url);
      if (!response) return fetch(request);
      const range = request.headers.get("Range");
      return range ? withRange(response, range) : response;
    })(),
  );
});

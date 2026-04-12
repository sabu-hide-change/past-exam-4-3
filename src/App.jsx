// npm install lucide-react recharts firebase
import React, { useState, useEffect } from 'react';
import { Check, X, Home, ChevronRight, List, AlertCircle, Save } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

// --- Firebase Configuration ---
// ※本番環境で以下のダミー文字列を実際の設定値に書き換えてください。
const firebaseConfig = {
  apiKey: "AIzaSyCyo4bAZwqaN2V0g91DehS6mHmjZD5XJTc",
  authDomain: "sabu-hide-web-app.firebaseapp.com",
  projectId: "sabu-hide-web-app",
  storageBucket: "sabu-hide-web-app.firebasestorage.app",
  messagingSenderId: "145944786114",
  appId: "1:145944786114:web:0da0c2d87a9e24ca6cf75b",
  measurementId: "G-XSS72H1ZKV"
};

// Firebaseの初期化（設定値がない場合はエラーを回避するためtry-catchで囲む）
let db = null;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (error) {
  console.error("Firebase初期化エラー:", error);
}

// アプリ固有のID（他の問題集アプリとデータが混ざらないようにするため）
const APP_ID = "past-exam-4-3";

// --- Quiz Data ---
const quizData = [
  {
    id: 1,
    title: "情報システムの処理形態",
    question: "次の情報処理システムの処理形態に関する説明として、最も不適切なものはどれか。",
    options: [
      "顧客のスマートフォンから、列車や航空機の座席予約を行えるようにするためには、OLTP（オンライントランザクション処理）が必要である。",
      "全国店舗の現在の売上高・受注高を表示するために必要なのは、リモートバッチ処理である。",
      "店舗の閉店後に、その日の売上データを集計するのに必要なのはバッチ処理である。",
      "工業用ロボットの自動運転システムや、航空管制システムのように、即座の対応が求められるシステムにはリアルタイム制御処理が必要である。"
    ],
    answerIndex: 1,
    explanation: `【解答：イ】\n[ここが重要]\n本問では情報システムの処理形態について問われています。\n・バッチ処理：一定期間の処理をまとめて一括で行う。（例：月末集計）リモートバッチ処理は通信回線を用いる方式。\n・OLTP：取引の度にリアルタイムで処理が行われる。整合性が求められるシステムで利用。（例：銀行ATM、座席予約）\n・リアルタイム制御処理：処理要求に即座に結果を返す。（例：自動運転、航空管制）\n\nア ○：座席予約は整合性を保つためOLTPが必要。\nイ ×：現在の売上高をリアルタイムで把握するにはOLTPが必要。バッチ処理では現在の状態を把握できない。\nウ ○：1日分を蓄積後、夜間算出なのでバッチ処理。\nエ ○：即座の対応が求められるためリアルタイム制御処理。`
  },
  {
    id: 2,
    title: "クライアントサーバシステム",
    question: "3階層クライアントサーバシステムに関する説明として、適切なものはどれか。",
    options: [
      "ファンクション層では、ユーザからの入力受付機能を提供する。",
      "プレゼンテーション層では、データの加工処理を行う。",
      "プレゼンテーション層、ファンクション層、データベース層は、別々のコンピュータに配置することも、同じコンピュータに配置することも出来る。",
      "ファンクション層とデータベース層は同じコンピュータに配置する必要がある。"
    ],
    answerIndex: 2,
    explanation: `【解答：ウ】\n[ここが重要]\n・プレゼンテーション層：ユーザインターフェースを提供（例：Webブラウザ）\n・ファンクション層（アプリケーション層）：データの加工処理（ビジネスロジック）を行う。\n・データベース層：データベースサーバ。\n3階層は論理的な区分であり、物理的な配置に制限はない。\n\nア ×：入力受付はプレゼンテーション層。\nイ ×：データ加工はファンクション層。\nウ ○：論理的区分なので物理的配置に制約はない。\nエ ×：物理的配置に制限はない。`
  },
  {
    id: 3,
    title: "ネットワークの負荷分散システム",
    question: "ネットワークの負荷分散システムに関する記述として、最も適切なものはどれか。",
    options: [
      "ロードバランサの負荷分散方式の１つであるアダプティブ方式とは、事前に設定された割り当て比率に応じて、クライアントからのリクエストを振り分ける方式のことである。",
      "ロードバランサの負荷分散方式の１つであるラウンドロビン方式は、応答時間が短いサーバにリクエストを振り分ける比率を多くする方式である。",
      "ロードバランサは、外部から送られてくるデータや処理要求を、複数のサーバに振り分け、一台あたりの負荷を抑える装置である。",
      "ロードバランサとは、複数のプロバイダと契約し、インターネット回線の冗長化を行う際に用いられる装置である。"
    ],
    answerIndex: 2,
    explanation: `【解答：ウ】\n[ここが重要]\nロードバランサは、データや処理要求を複数サーバに振り分け、負荷を抑える装置です。\n・ラウンドロビン：均等に振り分ける\n・アダプティブ：サーバの変化や状況（応答時間、コネクション数など）に合わせて振り分ける\n\nア ×：アダプティブは状況に合わせて振り分ける方式。\nイ ×：ラウンドロビンは均等に振り分ける方式。\nウ ○：ロードバランサの正しい説明。\nエ ×：複数プロバイダで冗長化を行うのはマルチホーミング。`
  },
  {
    id: 4,
    title: "情報システムの性能1",
    question: "情報システムの性能に関する次の文中の空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。\nシステムに何らかの処理要求を送り終えてから、始めの結果が返ってくるまでの応答時間のことを（ Ａ ）という。一方、処理要求の入力を開始してから、全ての処理結果が出力されるまでの時間のことを（ Ｂ ）という。\n単位時間あたりに実行される処理件数を（ Ｃ ）という。例えば、1時間あたりに実行されるトランザクション数などが（ Ｃ ）に当たる。\nベンチマークテストで処理速度を測定する単位の一つである（ Ｄ ）は、1秒間に実行できる浮動小数点演算の数を表したものである。",
    options: [
      "Ａ：レスポンスタイム　Ｂ：ターンアラウンドタイム Ｃ：オーバーヘッド　Ｄ：FLOPS",
      "Ａ：レスポンスタイム　Ｂ：ターンアラウンドタイム Ｃ：スループット　Ｄ：FLOPS",
      "Ａ：ターンアラウンドタイム　Ｂ：レスポンスタイム Ｃ：オーバーヘッド　Ｄ：MIPS",
      "Ａ：ターンアラウンドタイム　Ｂ：レスポンスタイム Ｃ：スループット　Ｄ：MIPS"
    ],
    answerIndex: 1,
    explanation: `【解答：イ】\n[図解代用]\n入力開始～表示終了全体が「ターンアラウンドタイム」。要求開始～表示開始が「レスポンスタイム」。\n\nＡ：レスポンスタイム（始めの結果が返ってくるまで）\nＢ：ターンアラウンドタイム（全ての処理結果が出力されるまで）\nＣ：スループット（単位時間あたりの処理件数）\nＤ：FLOPS（1秒間に実行できる浮動小数点演算の数。MIPSは1秒間の命令数を100万単位で表す）`
  },
  {
    id: 5,
    title: "情報システムの性能2",
    question: "情報システムの性能に関する説明として、最も不適切なものはどれか。",
    options: [
      "ある処理を行うために、間接的・付加的に必要となる処理やシステムリソースのことをオーバーヘッドという。",
      "1台のコンピュータで同時に複数の処理を並行して行う機能のことをマルチタスクという。マルチタスクでは、例えば、同時に複数のアプリケーションを実行することができる。",
      "サイクルタイムとは、繰り返される一連の作業プロセスにおいて、その一周期にかかる時間のことである。",
      "CPUが記憶装置にデータを書き込み、読み出しを行うのに必要な時間のことをレスポンスタイムという。"
    ],
    answerIndex: 3,
    explanation: `【解答：エ】\nア ○：オーバーヘッドの正しい説明。\nイ ○：マルチタスクの正しい説明。\nウ ○：サイクルタイムの正しい説明。\nエ ×：CPUが記憶装置にアクセスする時間は「アクセスタイム」。レスポンスタイムは処理要求から最初の応答までの時間。`
  },
  {
    id: 6,
    title: "情報システムの性能3",
    question: "通信品質の指標に関する記述として、最も適切なものはどれか。",
    options: [
      "レイテンシとは、単位時間あたりに実行される処理件数のことである。",
      "レイテンシが小さいと、データの送信と到着に時間がかかるため、スループットが低下する可能性がある。",
      "ジッタとは、デジタル信号の品質を示す指標のひとつで、信号を伝送する際に生じる時間軸方向のズレや揺らぎのことである。",
      "ジッタが大きい環境でPing値を連続で測定すると、Ping値の最大値と最小値の差は小さくなる。"
    ],
    answerIndex: 2,
    explanation: `【解答：ウ】\n[ここが重要]\n・レイテンシ：通信の遅延時間。\n・ジッタ：時間軸方向のズレや揺らぎ。音声や映像の乱れの原因。\n\nア ×：単位時間あたりの処理件数はスループット。\nイ ×：レイテンシが大きい（遅延が長い）とスループットが低下する。\nウ ○：ジッタの正しい説明。\nエ ×：ジッタが大きいと、Ping値の最大値と最小値の差は「大きく」なる。`
  },
  {
    id: 7,
    title: "情報システムの信頼性",
    question: "情報システムの信頼性に関する説明として、最も不適切なものはどれか。",
    options: [
      "信頼性は平均故障間隔（MTBF）という指標で評価される。MTBFは故障を修理して回復してから、次の故障が発生するまでの平均時間を表す。",
      "保守性は平均修理時間（MTTR）という指標で評価される。MTTRは故障が発生した場合に、修理にかかる平均時間を表す。",
      "可用性は稼働率という指標で評価される。稼働率はシステムの運用時間に占める、稼働時間の割合を表す。",
      "フェールセーフとは、故障が発生した際に、処理を中断することなく機能を維持するシステム構成を表す。"
    ],
    answerIndex: 3,
    explanation: `【解答：エ】\n・Reliability(信頼性)：MTBF(平均故障間隔)\n・Availability(可用性)：稼働率\n・Serviceability(保守性)：MTTR(平均修理時間)\n\nア ○：MTBFの説明として適切。\nイ ○：MTTRの説明として適切。\nウ ○：稼働率の説明として適切。\nエ ×：処理を中断することなく機能を維持するのは「フェールソフト」。フェールセーフはシステムを「安全な方向」に動作させる設計。`
  },
  {
    id: 8,
    title: "信頼性の計算",
    question: "あるシステムの運用経過（稼働120h、修理3h、稼働100h、修理4h、稼働140h、修理2h）がある。このシステムの平均故障間隔（MTBF）について最も適切なものを選べ。",
    options: [
      "120時間",
      "123時間",
      "128時間",
      "130時間"
    ],
    answerIndex: 0,
    explanation: `【解答：ア】\nMTBF ＝ 稼働時間の合計 ÷ 故障回数\n稼働時間の合計 ＝ 120 ＋ 100 ＋ 140 ＝ 360時間\n故障回数 ＝ 3回\nMTBF ＝ 360 ÷ 3 ＝ 120時間`
  },
  {
    id: 9,
    title: "可用性の計算",
    question: "あるシステムの運用経過（稼働120h、修理12h、稼働100h、修理18h、稼働140h、修理10h）がある。このシステムの稼働率について最も適切なものを選べ。",
    options: [
      "75%",
      "80%",
      "85%",
      "90%"
    ],
    answerIndex: 3,
    explanation: `【解答：エ】\n稼働率 ＝ 稼働時間の合計 ÷ 運用時間\n稼働時間の合計 ＝ 120 ＋ 100 ＋ 140 ＝ 360時間\n修理時間の合計 ＝ 12 ＋ 18 ＋ 10 ＝ 40時間\n運用時間 ＝ 360 ＋ 40 ＝ 400時間\n稼働率 ＝ 360 ÷ 400 ＝ 0.90（90%）`
  },
  {
    id: 10,
    title: "保守性の計算",
    question: "あるシステムの運用経過（稼働120h、修理3h、稼働100h、修理4h、稼働140h、修理2h）がある。このシステムの平均修理時間（MTTR）について最も適切なものを選べ。",
    options: [
      "1.5時間",
      "2時間",
      "3時間",
      "6時間"
    ],
    answerIndex: 2,
    explanation: `【解答：ウ】\nMTTR ＝ 修理時間の合計 ÷ 故障回数\n修理時間の合計 ＝ 3 ＋ 4 ＋ 2 ＝ 9時間\n故障回数 ＝ 3回\nMTTR ＝ 9 ÷ 3 ＝ 3時間`
  },
  {
    id: 11,
    title: "直列方式と並列方式の稼働率計算",
    question: "稼働率が90%のメインサーバと、稼働率が80%のサブサーバがある。この2台のサーバを並列に接続した場合と、直列で接続した場合のそれぞれにおけるシステム全体の稼働率について適切なものを選べ。",
    options: [
      "並列方式　72%、直列方式　72%",
      "並列方式　72%、直列方式　98%",
      "並列方式　85%、直列方式　80%",
      "並列方式 98%、直列方式　72%",
      "並列方式 98%、直列方式　80 %"
    ],
    answerIndex: 3,
    explanation: `【解答：エ】\n・並列方式の稼働率 ＝ 1 － (1 － 0.90) × (1 － 0.80) ＝ 1 － (0.10 × 0.20) ＝ 1 － 0.02 ＝ 0.98 (98%)\n・直列方式の稼働率 ＝ 0.90 × 0.80 ＝ 0.72 (72%)`
  },
  {
    id: 12,
    title: "情報システムの高信頼化へのアプローチ",
    question: "情報システムの信頼性を高めるアプローチに関する次の文中の空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。\n故障や障害が発生しないよう対処する取り組みを、Ａという。あらかじめ故障を想定して情報システムを設計することが重要となる。\n故障や障害が発生したときも主な機能の動作が続行できるように設計するＢ、システムの被害を最小限にとどめる動作をさせるＣ、処理を中断することなく機能を維持するシステム構成方法をＤという。",
    options: [
      "Ａ：フォールトアボイダンス　　 Ｂ：フェールセーフ　Ｃ：フェールソフト　 　　　 Ｄ：フォールトトレランス",
      "Ａ：フォールトアボイダンス　　 Ｂ：フォールトトレランス　Ｃ：フェールセーフ　 Ｄ：フェールソフト",
      "Ａ：フェールセーフ　　 Ｂ：フォールトアボイダンス　　Ｃ：フォールトトレランス 　Ｄ：フェールソフト",
      "Ａ：フェールセーフ 　 　Ｂ：フォールトトレランス　　Ｃ：フェールソフト　 　 Ｄ： フォールトアボイダンス"
    ],
    answerIndex: 1,
    explanation: `【解答：イ】\nＡ：フォールトアボイダンス（事前対策により障害を回避）\nＢ：フォールトトレランス（一部が故障しても動作続行できるよう設計。二重化など）\nＣ：フェールセーフ（被害を最小限に、安全な方向へ動作）\nＤ：フェールソフト（機能低下しても処理を中断せず維持）`
  },
  {
    id: 13,
    title: "システムとデータの保護1",
    question: "空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。\n（ Ａ ）は、前回フルバックアップからの差分だけをバックアップする。\n（ Ｂ ）は、直前のバックアップとの差分だけをバックアップする。\n（ Ｃ ）は、ハードディスクを2重に持つ構成である。\n（ Ｄ ）は、2つのシステムを用意しておき、普段は待機しておき、障害が発生した場合に待機系に切り替えて運用する。",
    options: [
      "Ａ：増分　Ｂ：差分　Ｃ：ミラーリング Ｄ：デュアルシステム",
      "Ａ：差分　Ｂ：増分　Ｃ：ミラーリング Ｄ：デュプレックスシステム",
      "Ａ：差分　Ｂ：増分　Ｃ：レプリケーション　Ｄ：デュプレックスシステム",
      "Ａ：増分　Ｂ：差分　Ｃ：レプリケーション　Ｄ：デュアルシステム"
    ],
    answerIndex: 1,
    explanation: `【解答：イ】\nＡ：差分バックアップ（前回フルバックアップからの差分）\nＢ：増分バックアップ（直前のバックアップからの差分）\nＣ：ミラーリング（HDを2重に持つ）\nＤ：デュプレックスシステム（主系と待機系。デュアルシステムは両方で同じ処理を行う）`
  },
  {
    id: 14,
    title: "システムとデータの保護2",
    question: "システムやデータを保護する機能の説明として、最も不適切なものはどれか。",
    options: [
      "UPS（無停電電源装置）とは、停電などで電源供給が停止した場合でも、一定時間、電力を供給する装置である。",
      "クラスタリングとは、独立して動作する物理的に複数のコンピュータを相互に接続し、全体として信頼性の高い、論理的に1台のコンピュータシステムを構築する形態である。",
      "フェールセーフとは、故障が発生した際に、処理を中断することなく機能を維持するシステム構成方法である。",
      "RAIDとは複数のハードディスクを構成することにより、ハードディスクの性能や信頼性を向上する技術である。"
    ],
    answerIndex: 2,
    explanation: `【解答：ウ】\nア ○：UPSの正しい説明。\nイ ○：クラスタリングの正しい説明。\nウ ×：処理を中断することなく機能を維持するのは「フェールソフト」。フェールセーフは安全な方向へ動作させること。\nエ ○：RAIDの正しい説明。`
  },
  {
    id: 15,
    title: "通信速度",
    question: "2台の端末がスイッチングハブにツイストペアケーブルで接続されている。この2台の端末間では、100MBのファイル転送を1分以内に終わらせたい。2台の端末およびスイッチングハブに必要な規格として、最も適切なものはどれか。",
    options: [
      "10BASE-T",
      "100BASE-TX",
      "100BASE-FX",
      "1000BASE-LX"
    ],
    answerIndex: 1,
    explanation: `【解答：イ】\n100MB ＝ 100 × 1024 × 1024 × 8 ＝ 838,860,800ビット\n1分（60秒）以内で転送するための速度 ＝ 838,860,800 ÷ 60 ≒ 13.98Mbps\nしたがって、10Mbps(10BASE-T)では不足し、100Mbps以上必要。\nツイストペアケーブルを使用するため、100BASE-TXが適切。（100BASE-FXや1000BASE-LXは光ファイバ）`
  },
  {
    id: 16,
    title: "データ送信時間",
    question: "通信速度64kbpsの専用線で接続された端末間で、1MBのファイルを転送するとき、このデータの送受信にかかるおおよその時間について最も適切なものを選べ。",
    options: [
      "16秒",
      "32秒",
      "64秒",
      "131秒"
    ],
    answerIndex: 3,
    explanation: `【解答：エ】\n1MB ＝ 1024 × 1024 × 8ビット ＝ 8,388,608ビット\n通信速度 ＝ 64kbps ＝ 64,000bps\n時間 ＝ 8,388,608 ÷ 64,000 ≒ 131秒\n（※簡易計算として 1MB=8,000,000ビットで割っても 8M ÷ 64k = 125秒 となり一番近いエが選べる）`
  },
  {
    id: 17,
    title: "LAN接続機器",
    question: "LAN接続に利用される機器の役割について、次の文中の空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを選べ。\n（ Ａ ）は、全ポートに転送する（物理層）。（ Ｂ ）は、宛先MACアドレスに基づき転送する（データリンク層）。（ Ｃ ）はIPアドレスに基づき異なるネットワークを接続する（ネットワーク層）。（ Ｄ ）はNICに割り当てられた識別番号。",
    options: [
      "Ａ：リピータハブ　Ｂ：スイッチングハブＣ：ルータ　Ｄ：MACアドレス",
      "Ａ：スイッチングハブ　Ｂ：リピータハブＣ：ルータ　Ｄ：MACアドレス",
      "Ａ：ルータ　Ｂ：スイッチングハブＣ：MACアドレス　Ｄ：リピータハブ",
      "Ａ：リピータハブ　Ｂ：MACアドレスＣ：スイッチングハブ　Ｄ：ルータ"
    ],
    answerIndex: 0,
    explanation: `【解答：ア】\nＡ：リピータハブ（物理層、全ポート転送）\nＢ：スイッチングハブ（データリンク層、MACアドレス転送）\nＣ：ルータ（ネットワーク層、IPアドレスによるルーティング）\nＤ：MACアドレス（NICの識別番号）`
  },
  {
    id: 18,
    title: "LAN",
    question: "PC-A(無線11Mbps)、ブロードバンドルータ(無線/100Mbps有線、IPマスカレード有効)、PC-B(100Mbps有線)で構成されたLANに関する記述として、最も適切なものはどれか。",
    options: [
      "PC-A（無線LAN）とPC-B（有線LAN）の間はデータ通信することができない。",
      "インターネットに接続したいPCには、グローバルIPアドレスを割り当てる必要がある。",
      "PC-A（無線LAN）からLAN対応プリンタを利用する場合、PC-Aは有線LANに接続しなおす必要がある。",
      "PC-Aとブロードバンドルータ間の接続がIEEE802.11b（通信速度11Mbps）で接続されている場合、PC-AとPC-B間の通信速度は、最大で11Mbpsとなる。"
    ],
    answerIndex: 3,
    explanation: `【解答：エ】\nア ×：ルータ経由で通信可能。伝送媒体が同じである必要はない。\nイ ×：IPマスカレードが有効なため、LAN内はプライベートIPでよい。\nウ ×：無線LAN経由で有線のプリンタを利用可能。\nエ ○：PC-A側の速度(11Mbps)がボトルネックとなるため、PC-A・PC-B間の最大速度は11Mbpsとなる。`
  },
  {
    id: 19,
    title: "LAN、ネットワーク",
    question: "LANやネットワークに関する記述のうち、最も不適切なものはどれか。",
    options: [
      "WANは、本社－支店間などの地理的に離れた拠点のLAN同士を接続することである。",
      "VPNは、社外からインターネットを経由してPCを社内LANに接続する際、通信のセキュリティを確保するために使われる。",
      "無線LANと有線LANは、同じ事業所内の同一セグメントでは併用することができない。",
      "IPv6は、IPアドレス空間の枯渇問題を解消するため、IPv4にかわるプロトコルとして設計された。"
    ],
    answerIndex: 2,
    explanation: `【解答：ウ】\nア ○：WANの正しい説明。\nイ ○：VPNの正しい説明。\nウ ×：無線LANルータ等を用いて、無線LANと有線LANを同一セグメントで併用することは可能である。\nエ ○：IPv6(128ビット)の正しい説明。`
  },
  {
    id: 20,
    title: "無線LAN",
    question: "無線LANに関する記述として、最も不適切なものはどれか。",
    options: [
      "ある事務所にパソコンが3台以上あり、お互いに通信する必要がある場合には、インフラストラクチャーモードを利用しなければならない。",
      "ブリッジタイプとして設定された無線LANアクセスポイントは、IPルーティングを行うので、IPアドレスが設定されていなければならない。",
      "事務所内のLANだけでなく、インターネットへも接続する無線LANアクセスポイントは、ルータタイプとして設定される。",
      "無線LANアクセスポイントと、無線LANを利用する端末やプリンタは、共通のSSIDを設定する。"
    ],
    answerIndex: 1,
    explanation: `【解答：イ】\nア ○：3台以上はアクセスポイントを介するインフラストラクチャーモードが必要（アドホックモードは1対1）。\nイ ×：ブリッジタイプはデータ転送の中継のみで、IPルーティングは行わない。IPアドレスの設定は不要。\nウ ○：ネットワークを接続するためルータタイプに設定。\nエ ○：SSIDは共通にする必要がある。`
  },
  {
    id: 21,
    title: "無線LAN2",
    question: "無線通信技術に関する記述として、最も適切なものを選べ。",
    options: [
      "無線LAN 規格IEEE802.11acに対応する機器は、2.4 GHz 帯を利用するのでBluetoothを使用する機器から電波干渉を受ける。",
      "無線LAN 規格IEEE802.11axは、Wi-Fi 6と呼ばれることもある。",
      "無線LANの電波干渉が発生している場合、使用する周波数帯を変更した場合でも電波干渉の対策にはならない。",
      "5GHz帯の周波数帯を使った無線LAN通信は通信速度が速く、通信距離が離れても通信が安定しているという特徴がある。"
    ],
    answerIndex: 1,
    explanation: `【解答：イ】\nア ×：IEEE802.11acは5GHz帯を利用する。\nイ ○：IEEE802.11axはWi-Fi 6と呼ばれる。\nウ ×：2.4GHz帯で干渉がある場合、5GHz帯に変更することで干渉を避けられる。\nエ ×：5GHz帯は通信距離が離れたり障害物があると不安定になりやすい。`
  }
];

// --- Components ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login'); // login, home, quiz, result, history
  const [userId, setUserId] = useState('');
  const [quizMode, setQuizMode] = useState('all'); // all, incorrect, review
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [filteredQuizData, setFilteredQuizData] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // ユーザーの履歴データ
  const [historyData, setHistoryData] = useState({
    answers: {}, // { quizId: { isCorrect: boolean } }
    reviewFlags: {} // { quizId: boolean }
  });

  // Firestoreからデータを読み込む
  const loadData = async (id) => {
    if (!db) return;
    setIsLoading(true);
    try {
      const docRef = doc(db, APP_ID, id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setHistoryData({
          answers: data.answers || {},
          reviewFlags: data.reviewFlags || {}
        });
        console.log("データを読み込みました", data);
      } else {
        setHistoryData({ answers: {}, reviewFlags: {} });
        console.log("新規ユーザーです");
      }
    } catch (error) {
      console.error("読み込みエラー:", error);
    }
    setIsLoading(false);
  };

  // Firestoreへデータを保存する
  const saveData = async (newData) => {
    if (!db || !userId) return;
    setIsSaving(true);
    try {
      await setDoc(doc(db, APP_ID, userId), newData, { merge: true });
      console.log("データを保存しました", newData);
      setSaveMessage('保存しました');
      setTimeout(() => setSaveMessage(''), 2000);
    } catch (error) {
      console.error("保存エラー:", error);
      setSaveMessage('保存エラー');
    }
    setIsSaving(false);
  };

  // ログイン処理
  const handleLogin = () => {
    if (userId.trim() === '') return;
    loadData(userId);
    setCurrentScreen('home');
  };

  // クイズ開始処理
  const startQuiz = (mode) => {
    setQuizMode(mode);
    let targetData = [];
    if (mode === 'all') {
      targetData = [...quizData];
    } else if (mode === 'incorrect') {
      targetData = quizData.filter(q => historyData.answers[q.id]?.isCorrect === false);
    } else if (mode === 'review') {
      targetData = quizData.filter(q => historyData.reviewFlags[q.id] === true);
    }

    if (targetData.length === 0) {
      alert("該当する問題がありません。");
      return;
    }

    setFilteredQuizData(targetData);
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
    setShowExplanation(false);
    setSelectedAnswer(null);
    setCurrentScreen('quiz');
  };

  // 解答を選択した時の処理
  const handleAnswerSelect = (index) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
    const currentQ = filteredQuizData[currentQuestionIndex];
    const isCorrect = index === currentQ.answerIndex;
    
    if (isCorrect) setScore(score + 1);

    const newUserAnswers = [...userAnswers, { questionId: currentQ.id, isCorrect, selected: index }];
    setUserAnswers(newUserAnswers);
    setShowExplanation(true);

    // 履歴データを更新して保存
    const newHistory = { ...historyData };
    if (!newHistory.answers) newHistory.answers = {};
    newHistory.answers[currentQ.id] = { isCorrect };
    setHistoryData(newHistory);
    saveData(newHistory);
  };

  // 次の問題へ
  const handleNext = () => {
    if (currentQuestionIndex < filteredQuizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowExplanation(false);
      setSelectedAnswer(null);
    } else {
      setCurrentScreen('result');
    }
  };

  // 要復習フラグのトグル
  const toggleReviewFlag = (quizId) => {
    const newHistory = { ...historyData };
    if (!newHistory.reviewFlags) newHistory.reviewFlags = {};
    newHistory.reviewFlags[quizId] = !newHistory.reviewFlags[quizId];
    setHistoryData(newHistory);
    saveData(newHistory);
  };

  // --- Screens ---

  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">システム構成とネットワーク<br/>過去問演習</h1>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">合言葉 (ユーザーID)</label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="共通の合言葉を入力"
            />
            <p className="text-xs text-gray-500 mt-2">PCとスマホで同じ合言葉を入力すると履歴が同期されます。</p>
          </div>
          <button
            onClick={handleLogin}
            disabled={!userId.trim()}
            className="w-full bg-blue-600 text-white p-3 rounded-md font-bold hover:bg-blue-700 disabled:bg-gray-400"
          >
            学習を始める
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <div className="min-h-screen bg-gray-100 flex items-center justify-center"><p className="text-xl font-bold text-gray-600">Loading...</p></div>;
  }

  if (currentScreen === 'home') {
    return (
      <div className="min-h-screen bg-gray-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold text-gray-800">学習メニュー</h1>
            <span className="text-sm text-gray-500">ID: {userId}</span>
          </div>

          <div className="space-y-4">
            <button onClick={() => startQuiz('all')} className="w-full bg-white p-6 rounded-lg shadow flex items-center justify-between hover:bg-blue-50">
              <div className="flex items-center">
                <List className="text-blue-500 mr-4" size={24} />
                <span className="text-lg font-bold text-gray-800">すべての問題 ({quizData.length}問)</span>
              </div>
              <ChevronRight className="text-gray-400" />
            </button>

            <button onClick={() => startQuiz('incorrect')} className="w-full bg-white p-6 rounded-lg shadow flex items-center justify-between hover:bg-red-50">
              <div className="flex items-center">
                <X className="text-red-500 mr-4" size={24} />
                <span className="text-lg font-bold text-gray-800">前回不正解の問題のみ</span>
              </div>
              <ChevronRight className="text-gray-400" />
            </button>

            <button onClick={() => startQuiz('review')} className="w-full bg-white p-6 rounded-lg shadow flex items-center justify-between hover:bg-yellow-50">
              <div className="flex items-center">
                <AlertCircle className="text-yellow-500 mr-4" size={24} />
                <span className="text-lg font-bold text-gray-800">要復習の問題のみ</span>
              </div>
              <ChevronRight className="text-gray-400" />
            </button>

            <button onClick={() => setCurrentScreen('history')} className="w-full bg-gray-800 text-white p-4 rounded-lg shadow flex items-center justify-center font-bold mt-8 hover:bg-gray-700">
              学習履歴・設定を見る
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'quiz') {
    const currentQ = filteredQuizData[currentQuestionIndex];
    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-20">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <span className="font-bold">問題 {currentQ.id} / {quizData.length}</span>
            <span className="text-sm">{currentQuestionIndex + 1} / {filteredQuizData.length} 問目</span>
          </div>

          {/* Question */}
          <div className="p-6">
            <h2 className="text-lg font-bold mb-4 whitespace-pre-wrap leading-relaxed">{currentQ.question}</h2>
            
            {/* Options */}
            <div className="space-y-3 mt-6">
              {currentQ.options.map((option, index) => {
                let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all ";
                if (!showExplanation) {
                  btnClass += "border-gray-200 hover:border-blue-400 hover:bg-blue-50";
                } else {
                  if (index === currentQ.answerIndex) {
                    btnClass += "border-green-500 bg-green-50";
                  } else if (index === selectedAnswer) {
                    btnClass += "border-red-500 bg-red-50";
                  } else {
                    btnClass += "border-gray-200 opacity-50";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showExplanation}
                    className={btnClass}
                  >
                    <div className="flex items-start">
                      <span className="font-bold mr-3">{["ア", "イ", "ウ", "エ"][index]}</span>
                      <span>{option}</span>
                      {showExplanation && index === currentQ.answerIndex && <Check className="ml-auto text-green-500 flex-shrink-0" />}
                      {showExplanation && index === selectedAnswer && index !== currentQ.answerIndex && <X className="ml-auto text-red-500 flex-shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="bg-blue-50 p-6 border-t border-blue-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-blue-800">解説</h3>
                <label className="flex items-center space-x-2 cursor-pointer bg-white px-3 py-1 rounded-full border border-gray-300 shadow-sm">
                  <input 
                    type="checkbox" 
                    checked={!!historyData.reviewFlags?.[currentQ.id]} 
                    onChange={() => toggleReviewFlag(currentQ.id)}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">要復習にする</span>
                </label>
              </div>
              <div className="text-gray-800 whitespace-pre-wrap leading-relaxed text-sm">
                {currentQ.explanation}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {showExplanation && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <div className="max-w-3xl mx-auto flex justify-between items-center">
              <button onClick={() => setCurrentScreen('home')} className="flex items-center text-gray-600 px-4 py-2 hover:bg-gray-100 rounded">
                <Home size={20} className="mr-2" /> 中断
              </button>
              <div className="text-sm text-gray-500">{saveMessage}</div>
              <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold flex items-center hover:bg-blue-700">
                {currentQuestionIndex < filteredQuizData.length - 1 ? '次の問題へ' : '結果を見る'} <ChevronRight size={20} className="ml-2" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (currentScreen === 'result') {
    const accuracy = Math.round((score / filteredQuizData.length) * 100);
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">学習完了！</h2>
          <div className="mb-8">
            <div className="text-5xl font-bold text-blue-600 mb-2">{score} <span className="text-2xl text-gray-500">/ {filteredQuizData.length}</span></div>
            <p className="text-gray-600">正答率: {accuracy}%</p>
          </div>
          <button
            onClick={() => setCurrentScreen('home')}
            className="w-full bg-blue-600 text-white p-3 rounded-md font-bold hover:bg-blue-700 flex justify-center items-center"
          >
            <Home className="mr-2" /> ホームに戻る
          </button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'history') {
    // 簡易的なチャート用データ
    const correctCount = Object.values(historyData.answers || {}).filter(a => a.isCorrect).length;
    const incorrectCount = Object.values(historyData.answers || {}).filter(a => !a.isCorrect).length;
    const unattemptedCount = quizData.length - (correctCount + incorrectCount);
    
    const chartData = [
      { name: '正解', value: correctCount, fill: '#10B981' },
      { name: '不正解', value: incorrectCount, fill: '#EF4444' },
      { name: '未解答', value: unattemptedCount, fill: '#9CA3AF' }
    ];

    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-6">
            <button onClick={() => setCurrentScreen('home')} className="mr-4 p-2 bg-white rounded-full shadow hover:bg-gray-100">
              <Home size={24} className="text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">学習履歴</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow col-span-1 md:col-span-1 flex flex-col justify-center items-center">
              <h3 className="text-gray-500 mb-2">全体の進捗</h3>
              <div className="text-4xl font-bold text-blue-600">{correctCount + incorrectCount} <span className="text-xl text-gray-400">/ {quizData.length}</span></div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow col-span-1 md:col-span-2 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={80} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="p-4 border-b">問題番号</th>
                  <th className="p-4 border-b">ステータス</th>
                  <th className="p-4 border-b">要復習</th>
                </tr>
              </thead>
              <tbody>
                {quizData.map(q => {
                  const ans = historyData.answers?.[q.id];
                  const isReview = historyData.reviewFlags?.[q.id];
                  return (
                    <tr key={q.id} className="border-b hover:bg-gray-50">
                      <td className="p-4">問題 {q.id}</td>
                      <td className="p-4">
                        {ans ? (
                          ans.isCorrect ? <span className="text-green-600 font-bold flex items-center"><Check size={16} className="mr-1"/> 正解</span> : <span className="text-red-600 font-bold flex items-center"><X size={16} className="mr-1"/> 不正解</span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="p-4">
                        <input 
                          type="checkbox" 
                          checked={!!isReview} 
                          onChange={() => toggleReviewFlag(q.id)}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    );
  }

  return null;
}
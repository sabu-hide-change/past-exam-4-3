// npm install lucide-react

import { useState, useEffect } from "react";
import { Home, ChevronRight, Check, X, BookOpen, RotateCcw, List, Star } from "lucide-react";

// ============================================================
// QUESTION DATA
// ============================================================
const ALL_QUESTIONS = [
  {
    id: 1,
    year: "基礎",
    category: "情報システムの処理形態",
    question: "次の情報処理システムの処理形態に関する説明として、最も不適切なものはどれか。",
    choices: [
      "顧客のスマートフォンから、列車や航空機の座席予約を行えるようにするためには、OLTP（オンライントランザクション処理）が必要である。",
      "全国店舗の現在の売上高・受注高を表示するために必要なのは、リモートバッチ処理である。",
      "店舗の閉店後に、その日の売上データを集計するのに必要なのはバッチ処理である。",
      "工業用ロボットの自動運転システムや、航空管制システムのように、即座の対応が求められるシステムにはリアルタイム制御処理が必要である。",
    ],
    correctIndex: 1,
    explanation: {
      summary: "情報システムの処理形態を、処理のタイミングや応答速度で分類すると以下のようになります。",
      keyPoints: [
        "【バッチ処理】一定期間の処理をまとめて一括で行う。毎日・毎月というように一定期間ごとに処理が発生するシステムで利用される。例：月末の売上集計処理、夜間のデータバックアップ処理など。",
        "【リモートバッチ処理】バッチ処理の一形態で、処理するコンピュータにデータを集める際に通信回線を用いる方式。",
        "【OLTP（オンライントランザクション処理）】取引の度にリアルタイムで処理が行われる。データの整合性が求められるシステムで利用される。例：銀行のATM、オンライン販売など。",
        "【リアルタイム制御処理】データの処理要求が発生したときに、即座に処理を行い結果を返す方式。例：工業用ロボットの自動運転システム、航空管制システムなど。",
      ],
      choices: [
        { label: "ア", correct: true, text: "列車や航空機の座席予約では、複数の顧客の予約が重複しないよう整合性を保つ必要がある。したがってOLTPが必要になる。記述は適切。" },
        { label: "イ", correct: false, text: "売上高や受注高は個々の取引ごとに整合性を保ちながら記録される必要がある。OLTPが必要。全国店舗のデータを集計するには通信回線が必要だが、バッチ処理では現在の状態を把握できない。記述は不適切。" },
        { label: "ウ", correct: true, text: "1日分のデータを蓄積した後、夜間に売上を算出している。したがってバッチ処理が必要になる。記述は適切。" },
        { label: "エ", correct: true, text: "即座に処理を行い結果を返す必要があるシステムなので、リアルタイム制御処理が必要。記述は適切。" },
      ],
    },
  },
  {
    id: 2,
    year: "基礎",
    category: "クライアントサーバシステム",
    question: "3階層クライアントサーバシステムに関する説明として、適切なものはどれか。",
    choices: [
      "ファンクション層では、ユーザからの入力受付機能を提供する。",
      "プレゼンテーション層では、データの加工処理を行う。",
      "プレゼンテーション層、ファンクション層、データベース層は、別々のコンピュータに配置することも、同じコンピュータに配置することも出来る。",
      "ファンクション層とデータベース層は同じコンピュータに配置する必要がある。",
    ],
    correctIndex: 2,
    explanation: {
      summary: "情報処理システムの処理形態を処理の分散で分けると、集中処理と分散処理に分類される。クライアントサーバシステムには2階層と3階層がある。",
      keyPoints: [
        "【2階層システム】サービスを提供するサーバと、サービスを受けるクライアントの2階層で成り立つ。",
        "【3階層システム】プレゼンテーション層（UIを提供。例：Webブラウザ）、ファンクション層＝アプリケーション層（データの加工処理。例：アプリケーションサーバ）、データベース層（例：DBサーバ）の3階層から成り立つ。",
        "3階層システムでは2階層システムでクライアント側にあった処理（ビジネスロジック）をファンクション層に配置し、処理が変わったときにクライアント側のソフトを配置し直す必要がなくなった。",
        "この3つの階層は論理的な区分のため、物理的な配置には様々なパターンが存在する。",
      ],
      choices: [
        { label: "ア", correct: false, text: "ユーザからの入力受付機能を提供するのはプレゼンテーション層。代表例はWebブラウザ。記述は不適切。" },
        { label: "イ", correct: false, text: "データの加工処理を行うのはファンクション層。アプリケーションサーバが代表例で、アプリケーション層とも呼ばれる。記述は不適切。" },
        { label: "ウ", correct: true, text: "3階層システムにおける各層は論理的な区分のため、物理的な配置には制約はない。1台のコンピュータに配置することも、別々のコンピュータに配置することも可能。記述は適切。" },
        { label: "エ", correct: false, text: "ウの解説の通り、3つの階層は論理的な区分のため物理的な配置には制限はない。記述は不適切。" },
      ],
    },
  },
  {
    id: 3,
    year: "基礎",
    category: "ネットワークの負荷分散システム",
    question: "ネットワークの負荷分散システムに関する記述として、最も適切なものはどれか。",
    choices: [
      "ロードバランサの負荷分散方式の１つであるアダプティブ方式とは、事前に設定された割り当て比率に応じて、クライアントからのリクエストを振り分ける方式のことである。",
      "ロードバランサの負荷分散方式の１つであるラウンドロビン方式は、応答時間が短いサーバにリクエストを振り分ける比率を多くする方式である。",
      "ロードバランサは、外部から送られてくるデータや処理要求を、複数のサーバに振り分け、一台あたりの負荷を抑える装置である。",
      "ロードバランサとは、複数のプロバイダと契約し、インターネット回線の冗長化を行う際に用いられる装置である。",
    ],
    correctIndex: 2,
    explanation: {
      summary: "ロードバランサは、外部から送られてくるデータや処理要求を複数のサーバに振り分け、一台あたりの負荷を抑える装置。",
      keyPoints: [
        "ロードバランサは一部のサーバで障害が発生した場合に、そのサーバを切り離し正常に動作している他のサーバのみに振り分けることで、システムの稼働を継続できる。",
        "【ラウンドロビン方式】クライアントからのリクエストをサーバに均等に振り分ける方式。",
        "【アダプティブ方式】サーバの変化や状況に合わせて振り分ける方式。サーバ応答時間、コネクション数、サーバ統計値をトータルに組み合わせて負荷を分散する。",
        "【マルチホーミング】複数のプロバイダと契約し、インターネット回線の冗長化を行う際に用いられる装置。",
      ],
      choices: [
        { label: "ア", correct: false, text: "アダプティブ方式とは、サーバの変化や状況に合わせて振り分ける方式。事前に設定された割り当て比率で振り分けるのは重み付けラウンドロビン。不適切。" },
        { label: "イ", correct: false, text: "ラウンドロビン方式とは、リクエストをサーバに均等に振り分ける方式。応答時間が短いサーバに多く振り分けるのは最速応答時間方式。不適切。" },
        { label: "ウ", correct: true, text: "ロードバランサの正しい説明。正解。" },
        { label: "エ", correct: false, text: "複数のプロバイダと契約しインターネット回線の冗長化を行う装置はマルチホーミング。不適切。" },
      ],
    },
  },
  {
    id: 4,
    year: "基礎",
    category: "情報システムの性能1",
    question: "情報システムの性能に関する次の文中の空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。\n\nシステムに何らかの処理要求を送り終えてから、始めの結果が返ってくるまでの応答時間のことを（Ａ）という。一方、処理要求の入力を開始してから、全ての処理結果が出力されるまでの時間のことを（Ｂ）という。\n\n単位時間あたりに実行される処理件数を（Ｃ）という。例えば、1時間あたりに実行されるトランザクション数などが（Ｃ）に当たる。\n\nベンチマークテストで処理速度を測定する単位の一つである（Ｄ）は、1秒間に実行できる浮動小数点演算の数を表したものである。",
    choices: [
      "Ａ：レスポンスタイム　Ｂ：ターンアラウンドタイム　Ｃ：オーバーヘッド　Ｄ：FLOPS",
      "Ａ：レスポンスタイム　Ｂ：ターンアラウンドタイム　Ｃ：スループット　Ｄ：FLOPS",
      "Ａ：ターンアラウンドタイム　Ｂ：レスポンスタイム　Ｃ：オーバーヘッド　Ｄ：MIPS",
      "Ａ：ターンアラウンドタイム　Ｂ：レスポンスタイム　Ｃ：スループット　Ｄ：MIPS",
    ],
    correctIndex: 1,
    explanation: {
      summary: "情報システムの性能に関する基本的な用語の整理。",
      keyPoints: [
        "【レスポンスタイム】処理要求を送ってから、始めの結果が返ってくるまでの応答時間。小さい方が性能が高い。",
        "【ターンアラウンドタイム】処理要求の入力を開始してから、全ての処理結果が出力されるまでの時間。小さい方が性能が高い。",
        "【スループット】単位時間あたりに実行される処理件数。大きい方が性能が高い。例：1時間あたりのトランザクション数。",
        "【FLOPS（Floating point Operations Per Second）】1秒間に実行できる浮動小数点演算の数。",
        "【MIPS（Million Instructions Per Second）】1秒間に実行できる命令数を100万単位で表したもの。",
      ],
      choices: [
        { label: "ア", correct: false, text: "CがオーバーヘッドでDがFLOPSの組み合わせは誤り。" },
        { label: "イ", correct: true, text: "A：レスポンスタイム、B：ターンアラウンドタイム、C：スループット、D：FLOPSが正しい組み合わせ。" },
        { label: "ウ", correct: false, text: "AとBが逆、CがオーバーヘッドでDがMIPSの組み合わせは誤り。" },
        { label: "エ", correct: false, text: "AとBが逆になっている。" },
      ],
    },
  },
  {
    id: 5,
    year: "基礎",
    category: "情報システムの性能2",
    question: "情報システムの性能に関する説明として、最も不適切なものはどれか。",
    choices: [
      "ある処理を行うために、間接的・付加的に必要となる処理やシステムリソースのことをオーバーヘッドという。",
      "1台のコンピュータで同時に複数の処理を並行して行う機能のことをマルチタスクという。マルチタスクでは、例えば、同時に複数のアプリケーションを実行することができる。",
      "サイクルタイムとは、繰り返される一連の作業プロセスにおいて、その一周期にかかる時間のことである。",
      "CPUが記憶装置にデータを書き込み、読み出しを行うのに必要な時間のことをレスポンスタイムという。",
    ],
    correctIndex: 3,
    explanation: {
      summary: "情報システムの性能を表す用語の整理。",
      keyPoints: [
        "【オーバーヘッド】ある処理を行うときに必要となる、コンピュータシステム全体に関わる制御や管理などの間接的・追加的な処理。またはこの処理によって消費されるシステムリソースのこと。",
        "【サイクルタイム】繰り返される一連の作業プロセスの一周期にかかる時間。",
        "【アクセスタイム】CPUが記憶装置にデータを書き込み、読み出しを行うのに必要な時間。",
        "【マルチタスク】同時に複数の処理を行う機能。例：複数のアプリケーションを起動して並列実行。",
        "【マルチスレッド】同時に複数のスレッド（処理単位）を起動して並列実行できること。アプリケーション内でのマルチタスクともいえる。",
      ],
      choices: [
        { label: "ア", correct: true, text: "オーバーヘッドの説明として適切。" },
        { label: "イ", correct: true, text: "マルチタスクの説明として適切。マルチスレッドはタスクより細かいコンピュータの処理単位を並列実行できること。" },
        { label: "ウ", correct: true, text: "サイクルタイムの説明として適切。" },
        { label: "エ", correct: false, text: "CPUが記憶装置にデータを書き込み・読み出しするのに必要な時間はアクセスタイム。レスポンスタイムは処理要求を送ってから始めの結果が返ってくるまでの応答時間。記述は不適切。" },
      ],
    },
  },
  {
    id: 6,
    year: "基礎",
    category: "情報システムの性能3（通信品質）",
    question: "通信品質の指標に関する記述として、最も適切なものはどれか。",
    choices: [
      "レイテンシとは、単位時間あたりに実行される処理件数のことである。",
      "レイテンシが小さいと、データの送信と到着に時間がかかるため、スループットが低下する可能性がある。",
      "ジッタとは、デジタル信号の品質を示す指標のひとつで、信号を伝送する際に生じる時間軸方向のズレや揺らぎのことである。",
      "ジッタが大きい環境でPing値を連続で測定すると、Ping値の最大値と最小値の差は小さくなる。",
    ],
    correctIndex: 2,
    explanation: {
      summary: "通信品質の指標であるレイテンシとジッタの整理。",
      keyPoints: [
        "【レイテンシ】転送要求を出してから実際にデータが送られてくるまでに生じる通信の遅延時間。遅延時間が短いことを「レイテンシが小さい（低い）」、長いことを「レイテンシが大きい（高い）」と表現する。",
        "【ジッタ】デジタル信号の品質を示す指標のひとつで、信号を伝送する際に生じる時間軸方向のズレや揺らぎ。音声や映像の乱れを生じさせる原因となる。",
        "ジッタとは、Ping値の最大値と最小値の差のこと。ジッタが大きい＝Ping値の最大値と最小値の差が大きい。",
      ],
      choices: [
        { label: "ア", correct: false, text: "単位時間あたりに実行される処理件数はスループット。レイテンシは通信の遅延時間のこと。不適切。" },
        { label: "イ", correct: false, text: "レイテンシが大きいと、データの送信と到着に時間がかかりスループットが低下する可能性がある。小さいは逆。不適切。" },
        { label: "ウ", correct: true, text: "ジッタの正しい説明。正解。" },
        { label: "エ", correct: false, text: "ジッタが大きいとはPing値の最大値と最小値の差が大きくなること。小さくなるという説明は逆。不適切。" },
      ],
    },
  },
  {
    id: 7,
    year: "基礎",
    category: "情報システムの信頼性",
    question: "情報システムの信頼性に関する説明として、最も不適切なものはどれか。",
    choices: [
      "信頼性は平均故障間隔（MTBF）という指標で評価される。MTBFは故障を修理して回復してから、次の故障が発生するまでの平均時間を表す。",
      "保守性は平均修理時間（MTTR）という指標で評価される。MTTRは故障が発生した場合に、修理にかかる平均時間を表す。",
      "可用性は稼働率という指標で評価される。稼働率はシステムの運用時間に占める、稼働時間の割合を表す。",
      "フェールセーフとは、故障が発生した際に、処理を中断することなく機能を維持するシステム構成を表す。",
    ],
    correctIndex: 3,
    explanation: {
      summary: "情報システムの信頼性を評価するRAS（Reliability・Availability・Serviceability）の整理。",
      keyPoints: [
        "【MTBF（Mean Time Between Failure：平均故障間隔）】信頼性の指標。故障を修理して回復してから次の故障が発生するまでの平均時間。大きいほど信頼性が高い。式：MTBF = 稼働時間の合計 ÷ 故障回数",
        "【MTTR（Mean Time To Repair：平均修理時間）】保守性の指標。故障が発生した場合の修理にかかる平均時間。小さいほど保守性が高い。式：MTTR = 修理時間の合計 ÷ 故障回数",
        "【稼働率】可用性の指標。システムの運用時間に占める稼働時間の割合。大きい方が可用性が高い。式：稼働率 = MTBF ÷ (MTBF + MTTR)",
        "【フェールセーフ】故障や障害が発生した場合にシステムを安全な方向に動作させる設計概念。例：ストーブが転倒した場合に自動的に消火。",
        "【フェールソフト】故障が発生した際に、処理を中断することなく機能を維持するシステム構成方法。",
        "【フォールトトレラント】構成部品の一部が故障しても正常に処理を続行できるシステム。",
      ],
      choices: [
        { label: "ア", correct: true, text: "MTBFの説明として適切。MTBF＝稼働時間の合計÷故障回数。" },
        { label: "イ", correct: true, text: "MTTRの説明として適切。MTTR＝修理時間の合計÷故障回数。" },
        { label: "ウ", correct: true, text: "稼働率の説明として適切。なお、稼働率に計画停止は含まない。" },
        { label: "エ", correct: false, text: "フェールソフトの説明をフェールセーフとして記述しており不適切。フェールセーフは故障や障害が発生した場合にシステムを安全な方向に動作させる設計概念。" },
      ],
    },
  },
  {
    id: 8,
    year: "計算",
    category: "信頼性の計算（MTBF）",
    question: "あるシステムの運用経過が以下の通りである。このシステムの平均故障間隔（MTBF）について最も適切なものを選べ。\n\n【運用データ】\n稼働時間：120時間、100時間、140時間（合計360時間）\n故障回数：3回\n修理時間：各故障後に修理あり",
    choices: ["120時間", "123時間", "128時間", "130時間"],
    correctIndex: 0,
    explanation: {
      summary: "MTBFは「故障を修理して回復してから次の故障が発生するまでの平均時間」を表す。",
      keyPoints: [
        "MTBF ＝ 稼働時間の合計 ÷ 故障回数",
        "稼働時間は120時間、100時間、140時間で合計360時間。",
        "故障は全部で3回発生。",
        "MTBF ＝ 360時間 ÷ 3回 ＝ 120時間",
        "修理時間の長さはMTBFの計算上は関係ない。",
      ],
      choices: [
        { label: "ア", correct: true, text: "MTBF = 360 ÷ 3 = 120時間。正解。" },
        { label: "イ", correct: false, text: "123時間は誤り。" },
        { label: "ウ", correct: false, text: "128時間は誤り。" },
        { label: "エ", correct: false, text: "130時間は誤り。" },
      ],
    },
  },
  {
    id: 9,
    year: "計算",
    category: "可用性の計算（稼働率）",
    question: "あるシステムの運用経過が以下の通りである。このシステムの稼働率について最も適切なものを選べ。\n\n【運用データ】\n稼働時間：120時間、100時間、140時間（合計360時間）\n修理時間：12時間、18時間、10時間（合計40時間）\n運用時間の合計：400時間",
    choices: ["75%", "80%", "85%", "90%"],
    correctIndex: 3,
    explanation: {
      summary: "稼働率は「システムの運用時間に占める稼働時間の割合」。",
      keyPoints: [
        "稼働率 ＝ 稼働時間の合計 ÷ 運用時間",
        "稼働時間：120+100+140 ＝ 360時間",
        "修理時間：12+18+10 ＝ 40時間",
        "運用時間：360+40 ＝ 400時間",
        "稼働率 ＝ 360 ÷ 400 ＝ 0.90 ＝ 90%",
        "別計算：MTBF = 360÷3 = 120時間、MTTR = 40÷3時間、稼働率 = MTBF ÷ (MTBF + MTTR) = 120 ÷ (120 + 40/3) = 90%",
      ],
      choices: [
        { label: "ア", correct: false, text: "75%は誤り。" },
        { label: "イ", correct: false, text: "80%は誤り。" },
        { label: "ウ", correct: false, text: "85%は誤り。" },
        { label: "エ", correct: true, text: "稼働率 = 360 ÷ 400 = 90%。正解。" },
      ],
    },
  },
  {
    id: 10,
    year: "計算",
    category: "保守性の計算（MTTR）",
    question: "あるシステムの運用経過が以下の通りである。このシステムの平均修理時間（MTTR）について最も適切なものを選べ。\n\n【運用データ】\n修理時間：3時間、4時間、2時間（合計9時間）\n故障回数：3回",
    choices: ["1.5時間", "2時間", "3時間", "6時間"],
    correctIndex: 2,
    explanation: {
      summary: "MTTRは「故障が発生した場合に修理にかかる平均時間」。小さいほど保守性が高い。",
      keyPoints: [
        "MTTR ＝ 修理時間の合計 ÷ 故障回数",
        "修理時間：3+4+2 ＝ 9時間",
        "故障回数：3回",
        "MTTR ＝ 9 ÷ 3 ＝ 3時間",
        "稼働時間の長さはMTTRの計算上は関係ない。",
      ],
      choices: [
        { label: "ア", correct: false, text: "1.5時間は誤り。" },
        { label: "イ", correct: false, text: "2時間は誤り。" },
        { label: "ウ", correct: true, text: "MTTR = 9 ÷ 3 = 3時間。正解。" },
        { label: "エ", correct: false, text: "6時間は誤り。" },
      ],
    },
  },
  {
    id: 11,
    year: "計算",
    category: "直列・並列方式の稼働率計算",
    question: "稼働率が90%のメインサーバと、稼働率が80%のサブサーバがある。この2台のサーバを並列に接続した場合と、直列で接続した場合のそれぞれにおけるシステム全体の稼働率について適切なものを選べ。",
    choices: [
      "並列方式　72%、直列方式　72%",
      "並列方式　72%、直列方式　98%",
      "並列方式　85%、直列方式　80%",
      "並列方式 98%、直列方式　72%",
      "並列方式 98%、直列方式　80%",
    ],
    correctIndex: 3,
    explanation: {
      summary: "複数の装置が接続されているシステム全体の稼働率の計算。",
      keyPoints: [
        "【並列方式】個々の装置が1つでも稼動していればシステム全体として稼動する。稼働率 ＝ 1 − (1 − Aの稼働率) × (1 − Bの稼働率)",
        "【直列方式】全ての装置が稼動していることがシステム全体の稼動条件。稼働率 ＝ Aの稼働率 × Bの稼働率",
        "並列：1 − (1 − 0.90) × (1 − 0.80) = 1 − 0.10 × 0.20 = 1 − 0.02 = 0.98 = 98%",
        "直列：0.90 × 0.80 = 0.72 = 72%",
      ],
      choices: [
        { label: "ア", correct: false, text: "並列72%・直列72%は誤り。" },
        { label: "イ", correct: false, text: "並列72%・直列98%は並列と直列が逆。" },
        { label: "ウ", correct: false, text: "並列85%・直列80%は誤り。" },
        { label: "エ", correct: true, text: "並列98%・直列72%が正しい。正解。" },
        { label: "オ", correct: false, text: "並列98%・直列80%は直列が誤り。" },
      ],
    },
  },
  {
    id: 12,
    year: "基礎",
    category: "情報システムの高信頼化へのアプローチ",
    question: "情報システムの信頼性を高めるアプローチに関する次の文中の空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを選べ。\n\n故障や障害が発生しないよう対処する取り組みを、Ａという。情報システムは故障しないことが理想だが、実際にはどうしても故障は発生する。そのため、あらかじめ故障を想定して設計することが重要となる。このような高信頼化へのアプローチには、故障や障害が発生したときも主な機能の動作が続行できるように設計するＢ、故障や障害が発生した場合にシステムの被害を最小限にとどめる動作をさせるＣなどがある。また、故障が発生した際に、処理を中断することなく機能を維持するシステム構成方法をＤという。",
    choices: [
      "Ａ：フォールトアボイダンス　Ｂ：フェールセーフ　Ｃ：フェールソフト　Ｄ：フォールトトレランス",
      "Ａ：フォールトアボイダンス　Ｂ：フォールトトレランス　Ｃ：フェールセーフ　Ｄ：フェールソフト",
      "Ａ：フェールセーフ　Ｂ：フォールトアボイダンス　Ｃ：フォールトトレランス　Ｄ：フェールソフト",
      "Ａ：フェールセーフ　Ｂ：フォールトトレランス　Ｃ：フェールソフト　Ｄ：フォールトアボイダンス",
    ],
    correctIndex: 1,
    explanation: {
      summary: "情報システムの信頼性を高めるアプローチに関する用語の整理。",
      keyPoints: [
        "【フォールトアボイダンス（Fault avoidance）】故障や障害が発生しないよう対処する取り組み。事前対策により障害を回避する。",
        "【フォールトトレランス（Fault tolerance）】構成部品の一部が故障しても正常に処理を続行できるように設計すること。例：二重化した電源システム。",
        "【フェールセーフ（Fail safe）】故障や障害が発生した場合にシステムを安全な方向に動作させる設計概念。例：鉄道で緊急事態時に急ブレーキ。",
        "【フェールソフト（Fail Soft）】故障が発生した際に、処理を中断することなく機能を維持するシステム構成方法。たとえ機能が低下しても完全に停止しないよう設計する。",
        "【フォールバック（Fall back）】故障や障害が発生した場合でも限定的ながらシステムの稼働を続行している状態のこと。",
      ],
      choices: [
        { label: "ア", correct: false, text: "BとCが逆。フェールセーフは安全方向への動作、フェールソフトは機能維持。" },
        { label: "イ", correct: true, text: "A：フォールトアボイダンス、B：フォールトトレランス、C：フェールセーフ、D：フェールソフトが正しい組み合わせ。" },
        { label: "ウ", correct: false, text: "AとBが逆になっている。" },
        { label: "エ", correct: false, text: "AがフェールセーフでDがフォールトアボイダンスは誤り。" },
      ],
    },
  },
  {
    id: 13,
    year: "基礎",
    category: "システムとデータの保護1",
    question: "業務に必要となるシステムやデータを保護するための、さまざまな機能がある。空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを選べ。\n\n（Ａ）バックアップは、前回フルバックアップからの差分だけをバックアップする。\n\n（Ｂ）バックアップは、直前のバックアップとの差分だけをバックアップする。\n\n（Ｃ）は、ハードディスクを2重に持つ構成である。これにより一方のハードディスクが故障しても、もう一方のハードディスクで業務を継続することができる。\n\n（Ｄ）は、2つのシステムを用意しておき、片方で業務の運用を行う。もう片方は、普段は待機しておき、障害が発生した場合に、待機系に切り替えて運用する。",
    choices: [
      "Ａ：増分　Ｂ：差分　Ｃ：ミラーリング　Ｄ：デュアルシステム",
      "Ａ：差分　Ｂ：増分　Ｃ：ミラーリング　Ｄ：デュプレックスシステム",
      "Ａ：差分　Ｂ：増分　Ｃ：レプリケーション　Ｄ：デュプレックスシステム",
      "Ａ：増分　Ｂ：差分　Ｃ：レプリケーション　Ｄ：デュアルシステム",
    ],
    correctIndex: 1,
    explanation: {
      summary: "バックアップ方式とシステム構成の障害対策の整理。",
      keyPoints: [
        "【フルバックアップ】全てのデータを一度にバックアップする。バックアップに最も時間がかかる。",
        "【差分バックアップ】前回のフルバックアップからの差分だけをバックアップする。",
        "【増分バックアップ】直前のバックアップ（フル・差分・増分どれでも）との差分だけをバックアップする。",
        "【ミラーリング】ハードディスクを2重に持つ構成。1つが故障しても業務継続可能。",
        "【レプリケーション】遠隔地の分散データベース間でオリジナルのデータベースの一部または全部を複写する機能。",
        "【デュプレックスシステム】2つのシステムを用意し、片方で運用、障害時に待機系に切り替える。ホットスタンバイ・コールドスタンバイがある。",
        "【デュアルシステム】2つのシステムを用意し、両方で同じ処理を行う。処理結果を照合しながら稼動する。",
      ],
      choices: [
        { label: "ア", correct: false, text: "AとBが逆。前回フルバックアップからの差分は差分バックアップ。DのデュアルシステムはDではなく両方で同じ処理をするもの。" },
        { label: "イ", correct: true, text: "A：差分、B：増分、C：ミラーリング、D：デュプレックスシステムが正しい組み合わせ。" },
        { label: "ウ", correct: false, text: "CがレプリケーションではなくミラーリングがCに相当する。" },
        { label: "エ", correct: false, text: "AとBが逆、CがレプリケーションでDがデュアルシステムは誤り。" },
      ],
    },
  },
  {
    id: 14,
    year: "基礎",
    category: "システムとデータの保護2",
    question: "システムやデータを保護する機能の説明として、最も不適切なものはどれか。",
    choices: [
      "UPS（無停電電源装置）とは、停電などで電源供給が停止した場合でも、一定時間、電力を供給する装置である。",
      "クラスタリングとは、独立して動作する物理的に複数のコンピュータを相互に接続し、全体として信頼性の高い、論理的に1台のコンピュータシステムを構築する形態である。",
      "フェールセーフとは、故障が発生した際に、処理を中断することなく機能を維持するシステム構成方法である。",
      "RAIDとは複数のハードディスクを構成することにより、ハードディスクの性能や信頼性を向上する技術である。",
    ],
    correctIndex: 2,
    explanation: {
      summary: "UPS、クラスタリング、フェールセーフ、RAIDなどの障害対策の整理。",
      keyPoints: [
        "【UPS（無停電電源装置）】停電などで電源供給が停止した場合でも一定時間電力を供給する装置。主にサーバマシンの安定稼働目的で利用。",
        "【クラスタリング】独立して動作する複数のコンピュータを相互接続し、全体として信頼性の高い論理的に1台のコンピュータシステムを構築する形態。障害時に他のコンピュータに処理を肩代わりさせシステム全体の停止を防ぐ。",
        "【フェールセーフ】故障や障害が発生した場合にシステムを安全な方向に動作させる設計概念。例：障害発生時にデータを確実に保存して安全に停止。",
        "【フェールソフト】故障が発生した際に、処理を中断することなく機能を維持するシステム構成方法。",
        "【RAID（Redundant Array of Inexpensive Disk）】複数のハードディスクを構成する機能。ミラーリングを含めて様々なディスク構成を編成し、ハードディスク全体としての信頼性や性能を向上できる。",
      ],
      choices: [
        { label: "ア", correct: true, text: "UPSの説明として適切。停電時の安全なシャットダウンとデータ保護が可能。" },
        { label: "イ", correct: true, text: "クラスタリングの説明として適切。クラウドコンピューティングなどでも活用されている。" },
        { label: "ウ", correct: false, text: "フェールソフトの説明をフェールセーフとして記述しており不適切。フェールセーフは故障時にシステムを安全な方向に動作させる設計概念。" },
        { label: "エ", correct: true, text: "RAIDの説明として適切。" },
      ],
    },
  },
  {
    id: 15,
    year: "計算",
    category: "通信速度（ケーブル規格）",
    question: "2台の端末がスイッチングハブにツイストペアケーブルで接続されている。この2台の端末間では、100MBのファイル転送を1分以内に終わらせたい。2台の端末およびスイッチングハブに必要な規格として、最も適切なものはどれか。",
    choices: ["10BASE-T", "100BASE-TX", "100BASE-FX", "1000BASE-LX"],
    correctIndex: 1,
    explanation: {
      summary: "ファイル転送時間の制限から必要な帯域を求め、ケーブル種別から規格を選択する。",
      keyPoints: [
        "ファイルサイズ：100MB ＝ 100×1024×1024×8ビット ＝ 838,860,800ビット",
        "1分（60秒）以内に転送：838,860,800 ÷ 60 ≒ 13,981,013 bps ≒ 約14Mbps",
        "100Mbpsが必要（10Mbpsでは不足）。",
        "ツイストペアケーブル（銅線）を使用しているため、光ファイバのFXやLXは不可。",
        "【10BASE-T】10Mbps、ツイストペアケーブル",
        "【100BASE-TX】100Mbps、ツイストペアケーブル ✓",
        "【100BASE-FX】100Mbps、光ファイバケーブル",
        "【1000BASE-T】1Gbps、ツイストペアケーブル",
        "【1000BASE-LX】1Gbps、光ファイバケーブル（長波長レーザー使用、長距離伝送向け）",
      ],
      choices: [
        { label: "ア", correct: false, text: "10BASE-Tは10Mbpsで不足。14Mbps以上が必要。" },
        { label: "イ", correct: true, text: "100BASE-TXは100Mbps・ツイストペアケーブルで条件を満たす。正解。" },
        { label: "ウ", correct: false, text: "100BASE-FXは光ファイバケーブル用で、ツイストペアケーブルでは使用不可。" },
        { label: "エ", correct: false, text: "1000BASE-LXは光ファイバケーブル用で、ツイストペアケーブルでは使用不可。" },
      ],
    },
  },
  {
    id: 16,
    year: "計算",
    category: "データ送信時間",
    question: "通信速度64kbpsの専用線で接続された端末間で、1MBのファイルを転送するとき、このデータの送受信にかかるおおよその時間について最も適切なものを選べ。ただし、計算には制御情報などのオーバーヘッドは含めず、回線速度とファイルサイズのみから算出すること。",
    choices: ["16秒", "32秒", "64秒", "131秒"],
    correctIndex: 3,
    explanation: {
      summary: "通信回線を用いてファイルを転送するときにかかる時間の計算。",
      keyPoints: [
        "ファイルサイズ：1MB ＝ 1024×1024×8ビット ＝ 8,388,608ビット",
        "通信速度：64kbps ＝ 64×1000bps ＝ 64,000ビット/秒",
        "※通信速度の場合は1K＝1000（データ容量の場合は1K＝1024）",
        "転送時間 ＝ 8,388,608 ÷ 64,000 ≒ 131秒",
        "ポイント：バイトをビットに換算（×8）し、通信速度のKは1000を使う。",
      ],
      choices: [
        { label: "ア", correct: false, text: "16秒は誤り。" },
        { label: "イ", correct: false, text: "32秒は誤り。" },
        { label: "ウ", correct: false, text: "64秒は誤り。" },
        { label: "エ", correct: true, text: "8,388,608 ÷ 64,000 ≒ 131秒。正解。" },
      ],
    },
  },
  {
    id: 17,
    year: "基礎",
    category: "LAN接続機器",
    question: "LAN接続に利用される機器の役割について、次の文中の空欄Ａ～Ｄに入る語句の組み合わせとして、最も適切なものを選べ。\n\n（Ａ）は、この機器に届いたデータを他の全てのポートに転送する。OSI参照モデルでは、物理層に属する。\n\n（Ｂ）は、OSI参照モデルにおけるデータリンク層に属する機器で、宛先MACアドレスに基づいて、宛先となるポートだけにデータを転送する。\n\n（Ｃ）は、OSI参照モデルにおけるネットワーク層に属する機器で、LANとWANなど、異なるネットワークを接続する。\n\n（Ｄ）は、コンピュータやプリンタをネットワークに接続するNICに割り当てられており、同一セグメント内のLAN通信に利用される。",
    choices: [
      "Ａ：リピータハブ　Ｂ：スイッチングハブ　Ｃ：ルータ　Ｄ：MACアドレス",
      "Ａ：スイッチングハブ　Ｂ：リピータハブ　Ｃ：ルータ　Ｄ：MACアドレス",
      "Ａ：ルータ　Ｂ：スイッチングハブ　Ｃ：MACアドレス　Ｄ：リピータハブ",
      "Ａ：リピータハブ　Ｂ：MACアドレス　Ｃ：スイッチングハブ　Ｄ：ルータ",
    ],
    correctIndex: 0,
    explanation: {
      summary: "LAN接続機器とOSI参照モデルの対応関係の整理。",
      keyPoints: [
        "【リピータハブ】届いたデータを他の全てのポートに転送する。OSI参照モデルの物理層に属する。全ポートに流すためデータ衝突が起きやすく伝送速度が低下することがある。",
        "【スイッチングハブ】MACアドレスを記憶し、宛先ポートだけにデータを送信する。OSI参照モデルのデータリンク層に属する。衝突を減らし伝送速度を向上できる。",
        "【ルータ】LANとWAN、LANとインターネット、異なるLAN同士を接続する機器。IPアドレスを基にデータの転送先を決定（ルーティング）。OSI参照モデルのネットワーク層に属する。",
        "【NIC・MACアドレス】コンピュータやプリンタなどの端末をネットワークに接続するためのネットワークインターフェースカード（NIC）。NICにはMACアドレスという識別番号が割り当てられる。",
      ],
      choices: [
        { label: "ア", correct: true, text: "A：リピータハブ（物理層）、B：スイッチングハブ（データリンク層）、C：ルータ（ネットワーク層）、D：MACアドレスが正しい。" },
        { label: "イ", correct: false, text: "AとBが逆になっている。" },
        { label: "ウ", correct: false, text: "AとCが入れ替わり、DとCも誤り。" },
        { label: "エ", correct: false, text: "BがMACアドレス、CとDが入れ替わっており誤り。" },
      ],
    },
  },
  {
    id: 18,
    year: "応用",
    category: "LAN（IPマスカレード・通信速度）",
    question: "1つのセグメントからなるLANを構築した（PC-Aは無線LAN、PC-Bは有線LAN接続、ブロードバンドルータにはIPマスカレード設定あり）。このLANに関する記述として、最も適切なものはどれか。",
    choices: [
      "PC-A（無線LAN）とPC-B（有線LAN）の間はデータ通信することができない。",
      "インターネットに接続したいPCには、グローバルIPアドレスを割り当てる必要がある。",
      "PC-A（無線LAN）からLAN対応プリンタを利用する場合、PC-Aは有線LANに接続しなおす必要がある。",
      "PC-Aとブロードバンドルータ間の接続がIEEE802.11b（通信速度11Mbps）で接続されている場合、PC-AとPC-B間の通信速度は、最大で11Mbpsとなる。",
    ],
    correctIndex: 3,
    explanation: {
      summary: "IPマスカレードとLAN通信の仕組みの整理。",
      keyPoints: [
        "【IPマスカレード（NAT/NAPT）】1つのグローバルIPアドレスを複数の端末で共有する技術。LAN内のプライベートIPアドレスをインターネット上で利用できるグローバルIPアドレスに変換する。LAN内の端末は意識せずにインターネットと通信可能。",
        "PC-AとPC-B間の経路：PC-A → ブロードバンドルータ → PC-B。隣り合う機器同士の伝送媒体が同じであればよく、PC-AとPC-Bが同じ媒体でなくてもよい。",
        "通信速度はボトルネック（最も遅い区間）で決まる。PC-Aとルータ間が11Mbpsなら全体の最大速度は11Mbps。",
        "無線LAN規格：IEEE802.11b（2.4GHz帯、11Mbps）、IEEE802.11a（5GHz帯、54Mbps）、IEEE802.11g（2.4GHz帯、54Mbps）、IEEE802.11n（2.4/5GHz帯、300Mbps）、IEEE802.11ac（5GHz帯、6.9Gbps・Wi-Fi5）、IEEE802.11ax（2.4/5GHz帯、9.6Gbps・Wi-Fi6）",
      ],
      choices: [
        { label: "ア", correct: false, text: "PC-A―ルータ―PC-Bと接続されており、隣り合う機器同士の伝送媒体が同じであればよく、PC-AとPC-Bは通信可能。不適切。" },
        { label: "イ", correct: false, text: "IPマスカレード設定があるためLAN内の端末はプライベートIPアドレスでインターネット通信可能。不適切。" },
        { label: "ウ", correct: false, text: "PC-Aとプリンタの伝送媒体が同じである必要はない。不適切。" },
        { label: "エ", correct: true, text: "PC-Aとルータ間が11Mbpsに制限されているため、PC-AとPC-B間の通信速度は最大11Mbps。適切。" },
      ],
    },
    table: {
      headers: ["規格", "周波数帯", "最大転送速度", "説明"],
      rows: [
        ["IEEE802.11a", "5.2GHz帯", "54Mbps", "高速だが2.4GHz帯のIEEE802.11bと互換性なし"],
        ["IEEE802.11b", "2.4GHz帯", "11Mbps", "無線LAN普及のきっかけとなった規格"],
        ["IEEE802.11g", "2.4GHz帯", "54Mbps", "IEEE802.11bと周波数帯が同じで互換性あり"],
        ["IEEE802.11n", "2.4GHz帯/5.2GHz帯", "300Mbps", "周波数帯を併用し高速で安定した通信を実現（Wi-Fi 4）"],
        ["IEEE802.11ac", "5.2GHz帯", "6.9Gbps", "IEEE802.11nを拡張した非常に高速な規格（Wi-Fi 5）"],
        ["IEEE802.11ad (WiGig)", "60GHz帯", "6.8Gbps", "他の無線LAN規格とは異なり60GHz帯を使用"],
        ["IEEE802.11ax", "2.4GHz帯/5.2GHz帯", "9.6Gbps", "IEEE802.11acを高速化した規格（Wi-Fi 6）"],
      ],
    },
  },
  {
    id: 19,
    year: "基礎",
    category: "LAN、ネットワーク",
    question: "LANやネットワークに関する記述のうち、最も不適切なものはどれか。",
    choices: [
      "WANは、本社－支店間などの地理的に離れた拠点のLAN同士を接続することである。",
      "VPNは、社外からインターネットを経由してPCを社内LANに接続する際、通信のセキュリティを確保するために使われる。",
      "無線LANと有線LANは、同じ事業所内の同一セグメントでは併用することができない。",
      "IPv6は、IPアドレス空間の枯渇問題を解消するため、IPv4にかわるプロトコルとして設計された。",
    ],
    correctIndex: 2,
    explanation: {
      summary: "LAN・WAN・VPN・IPv6に関する基礎知識の整理。",
      keyPoints: [
        "【WAN（Wide Area Network）】企業外部とのネットワーク。同一企業内でも地理的に離れた拠点間を結んだネットワークもWANと呼ぶ。",
        "【LAN（Local Area Network）】企業内部のネットワーク。企業内のPC・サーバ・プリンタなどと通信できる。",
        "【VPN（Virtual Private Network）】仮想私設回線網。インターネット回線上にプライベートネットワークとして専用回線を仮想的に作る。認証や暗号化によりセキュリティを確保。",
        "【IPv4】現在広く普及するIPアドレス。32ビットの数値で「234.5.67.88」のような形式。IPアドレス枯渇問題がある。",
        "【IPv6】IPv4に代わるプロトコル。128ビットの数値を使用し、アドレス枯渇の懸念はほぼない。",
        "無線LANの親機（無線LANルータや無線LANアクセスポイント）にはLANポートがあり、無線LANと有線LANを同時に併用できる。",
      ],
      choices: [
        { label: "ア", correct: true, text: "WANは外部接続だが、同一企業内でも地理的に離れた拠点間ネットワークをWANと呼ぶ。適切。" },
        { label: "イ", correct: true, text: "VPNはインターネット回線を通じてセキュリティを確保した専用回線を仮想的に作る。社外から社内LANへの接続に使われる。適切。" },
        { label: "ウ", correct: false, text: "無線LANルータにはLANポートがあり、無線LANと有線LANを同時に併用できる。不適切。" },
        { label: "エ", correct: true, text: "IPv6はIPv4のアドレス枯渇問題を解消するために設計された128ビットのプロトコル。適切。" },
      ],
    },
  },
  {
    id: 20,
    year: "応用",
    category: "無線LAN",
    question: "無線LANは、その通信速度の高速化に伴い、急速に普及している。無線LANに関する記述として、最も不適切なものはどれか。",
    choices: [
      "ある事務所にパソコンが3台以上あり、お互いに通信する必要がある場合には、インフラストラクチャーモードを利用しなければならない。",
      "ブリッジタイプとして設定された無線LANアクセスポイントは、IPルーティングを行うので、IPアドレスが設定されていなければならない。",
      "事務所内のLANだけでなく、インターネットへも接続する無線LANアクセスポイントは、ルータタイプとして設定される。",
      "無線LANアクセスポイントと、無線LANを利用する端末やプリンタは、共通のSSIDを設定する。",
    ],
    correctIndex: 1,
    explanation: {
      summary: "無線LANの接続形態・アクセスポイントのタイプ・SSIDに関する整理。",
      keyPoints: [
        "【アドホックモード】機器同士が直接通信する方式。通信する本体のPC以外に同時に2台以上の相手と通信できない。",
        "【インフラストラクチャーモード】アクセスポイントを介して通信する方式。複数の機器が同時にネットワークに接続可能。3台以上の端末が互いに通信するにはこのモードが必要。",
        "【ブリッジタイプ】単にデータ転送の中継を行うだけ。宛先MACアドレスによる通信制御を行う（スイッチングハブに似た動作）。IPルーティングは行わず、IPアドレスの設定は不要。",
        "【ルータタイプ】ルータとしての機能を持ち、異なるネットワークを接続する。LANとインターネットの接続には必要。市販の無線LAN機器（無線LANルータ）はこのタイプが多い。",
        "【SSID（Service Set Identifier）】無線LANアクセスポイントを識別するための名前。アクセスポイントと端末に同じSSIDを設定することで接続できる。",
      ],
      choices: [
        { label: "ア", correct: true, text: "3台以上の端末が互いに通信するにはインフラストラクチャーモードが必要。適切。" },
        { label: "イ", correct: false, text: "ブリッジタイプはIPルーティングを行わない。MACアドレスによる通信制御を行うためIPアドレスの設定は不要。不適切。" },
        { label: "ウ", correct: true, text: "複数のネットワーク（LAN・インターネット）を接続するため、ルータタイプとして設定が必要。適切。" },
        { label: "エ", correct: true, text: "アクセスポイントと端末は同じSSIDを設定する必要がある。適切。" },
      ],
    },
  },
  {
    id: 21,
    year: "応用",
    category: "無線LAN2（Wi-Fi規格）",
    question: "無線通信技術に関する記述として、最も適切なものを選べ。",
    choices: [
      "無線LAN 規格IEEE802.11acに対応する機器は、2.4 GHz帯を利用するのでBluetoothを使用する機器から電波干渉を受ける。",
      "無線LAN 規格IEEE802.11axは、Wi-Fi 6と呼ばれることもある。",
      "無線LANの電波干渉が発生している場合、使用する周波数帯を変更した場合でも電波干渉の対策にはならない。",
      "5GHz帯の周波数帯を使った無線LAN通信は通信速度が速く、通信距離が離れても通信が安定しているという特徴がある。",
    ],
    correctIndex: 1,
    explanation: {
      summary: "無線LAN規格の周波数帯・通信速度・世代の整理。",
      keyPoints: [
        "【2.4GHz帯の特徴】壁や柱などがあっても電波が届きやすい。一方、BluetoothやIoT機器・電子レンジなど多くの機器が同じ周波数帯を使用するため電波干渉が起きやすい。",
        "【5GHz帯の特徴】利用機器が少ないため電波干渉を受けにくく安定して通信できる。一方、通信距離が離れたり壁などの遮蔽物が多いと不安定になる。",
        "IEEE802.11acは5GHz帯のみ使用する（Wi-Fi 5）。Bluetoothは2.4GHz帯を使用。",
        "IEEE802.11ax（Wi-Fi 6）は2.4GHz帯と5GHz帯の両方を使用する。",
        "電波干渉対策として、2.4GHz帯から5GHz帯への変更が有効。",
      ],
      choices: [
        { label: "ア", correct: false, text: "IEEE802.11acは5GHz帯を使用するため、2.4GHz帯のBluetoothからの電波干渉は受けにくい。不適切。" },
        { label: "イ", correct: true, text: "IEEE802.11axはWi-Fi 6とも呼ばれる。適切。" },
        { label: "ウ", correct: false, text: "2.4GHz帯から5GHz帯に変更することで電波干渉対策になる。不適切。" },
        { label: "エ", correct: false, text: "5GHz帯は通信速度は速いが、通信距離が離れると不安定になる。安定しているという説明は誤り。不適切。" },
      ],
    },
    table: {
      headers: ["規格", "周波数帯", "最大速度", "世代", "策定時期"],
      rows: [
        ["IEEE802.11", "2.4GHz帯", "2Mbps", "—", "1997年"],
        ["IEEE802.11b", "2.4GHz帯", "11Mbps", "—", "1999年"],
        ["IEEE802.11a", "5GHz帯", "54Mbps", "—", "1999年"],
        ["IEEE802.11g", "2.4GHz帯", "54Mbps", "—", "2003年"],
        ["IEEE802.11n", "2.4GHz帯/5GHz帯", "600Mbps", "Wi-Fi 4", "2009年"],
        ["IEEE802.11ac", "5GHz帯", "6.9Gbps", "Wi-Fi 5", "2013年"],
        ["IEEE802.11ax", "2.4GHz帯/5GHz帯", "9.6Gbps", "Wi-Fi 6", "2019年"],
      ],
    },
  },
];

// ============================================================
// HELPER
// ============================================================
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.log(`[Storage] Failed to load "${key}":`, e);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    console.log(`[Storage] Saved "${key}"`);
  } catch (e) {
    console.log(`[Storage] Failed to save "${key}":`, e);
  }
}

const LABEL_MAP = ["ア", "イ", "ウ", "エ", "オ"];

// ============================================================
// APP
// ============================================================
export default function App() {
  const [screen, setScreen] = useState("start");
  const [mode, setMode] = useState("all");
  const [questionQueue, setQuestionQueue] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [answered, setAnswered] = useState(false);

  // Persistent state
  const [history, setHistory] = useState(() => loadStorage("quiz_history", {}));
  const [reviews, setReviews] = useState(() => loadStorage("quiz_reviews", {}));

  // Derived
  const currentQ = questionQueue[qIndex] || null;

  function saveHistory(newHistory) {
    setHistory(newHistory);
    saveStorage("quiz_history", newHistory);
  }

  function saveReviews(newReviews) {
    setReviews(newReviews);
    saveStorage("quiz_reviews", newReviews);
  }

  function buildQueue(m) {
    console.log(`[Mode] Building queue for mode: ${m}`);
    let pool = ALL_QUESTIONS;
    if (m === "incorrect") {
      pool = ALL_QUESTIONS.filter((q) => {
        const h = history[q.id];
        return h && h.lastCorrect === false;
      });
    } else if (m === "review") {
      pool = ALL_QUESTIONS.filter((q) => reviews[q.id] === true);
    }
    if (pool.length === 0) return null;
    return [...pool].sort(() => Math.random() - 0.5);
  }

  function startQuiz(m) {
    const q = buildQueue(m);
    if (!q) {
      alert(
        m === "incorrect"
          ? "前回不正解の問題がありません。"
          : "要復習にチェックされた問題がありません。"
      );
      return;
    }
    setMode(m);
    setQuestionQueue(q);
    setQIndex(0);
    setSelectedChoice(null);
    setAnswered(false);
    console.log(`[Quiz] Started mode="${m}", ${q.length} questions`);
    setScreen("quiz");
  }

  function handleChoiceClick(idx) {
    if (answered) return;
    setSelectedChoice(idx);
    setAnswered(true);
    const q = currentQ;
    const correct = idx === q.correctIndex;
    const newHistory = {
      ...history,
      [q.id]: {
        lastCorrect: correct,
        attempts: ((history[q.id]?.attempts) || 0) + 1,
        correctCount: ((history[q.id]?.correctCount) || 0) + (correct ? 1 : 0),
      },
    };
    saveHistory(newHistory);
    console.log(`[Answer] Q${q.id}: ${correct ? "correct" : "incorrect"}`);
  }

  function handleNext() {
    if (qIndex + 1 >= questionQueue.length) {
      setScreen("result");
    } else {
      setQIndex((i) => i + 1);
      setSelectedChoice(null);
      setAnswered(false);
    }
  }

  function toggleReview(qId) {
    const newReviews = { ...reviews, [qId]: !reviews[qId] };
    saveReviews(newReviews);
    console.log(`[Review] Q${qId}: ${!reviews[qId]}`);
  }

  const correctInSession = questionQueue?.filter(
    (q) => history[q.id]?.lastCorrect === true
  ).length || 0;

  // ============================================================
  // SCREENS
  // ============================================================
  if (screen === "start") {
    return <StartScreen onStart={startQuiz} onHistory={() => setScreen("history")} history={history} reviews={reviews} />;
  }
  if (screen === "quiz" && currentQ) {
    return (
      <QuizScreen
        question={currentQ}
        qIndex={qIndex}
        total={questionQueue.length}
        selectedChoice={selectedChoice}
        answered={answered}
        isReview={!!reviews[currentQ.id]}
        onChoice={handleChoiceClick}
        onNext={handleNext}
        onToggleReview={() => toggleReview(currentQ.id)}
        onHome={() => setScreen("start")}
      />
    );
  }
  if (screen === "result") {
    const total = questionQueue.length;
    const correct = questionQueue.filter((q) => {
      const h = history[q.id];
      return h && h.lastCorrect === true;
    }).length;
    return (
      <ResultScreen
        correct={correct}
        total={total}
        onRestart={() => startQuiz(mode)}
        onHome={() => setScreen("start")}
        onHistory={() => setScreen("history")}
      />
    );
  }
  if (screen === "history") {
    return <HistoryScreen history={history} reviews={reviews} onHome={() => setScreen("start")} onToggleReview={(id) => { const nr = { ...reviews, [id]: !reviews[id] }; saveReviews(nr); }} />;
  }
  return null;
}

// ============================================================
// START SCREEN
// ============================================================
function StartScreen({ onStart, onHistory, history, reviews }) {
  const totalAttempted = Object.keys(history).length;
  const reviewCount = Object.values(reviews).filter(Boolean).length;
  const incorrectCount = ALL_QUESTIONS.filter((q) => history[q.id]?.lastCorrect === false).length;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)", fontFamily: "'Noto Sans JP', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700&family=Orbitron:wght@700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        .btn-primary { background: linear-gradient(90deg, #3b82f6, #6366f1); color: white; border: none; border-radius: 12px; padding: 14px 24px; font-size: 16px; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.2s; font-family: 'Noto Sans JP', sans-serif; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(99,102,241,0.4); }
        .btn-secondary { background: rgba(255,255,255,0.08); color: #94a3b8; border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; padding: 14px 24px; font-size: 15px; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.2s; font-family: 'Noto Sans JP', sans-serif; }
        .btn-secondary:hover { background: rgba(255,255,255,0.14); color: #e2e8f0; }
        .btn-yellow { background: linear-gradient(90deg, #f59e0b, #d97706); color: white; border: none; border-radius: 12px; padding: 14px 24px; font-size: 15px; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.2s; font-family: 'Noto Sans JP', sans-serif; }
        .btn-yellow:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(245,158,11,0.4); }
        .btn-red { background: linear-gradient(90deg, #ef4444, #dc2626); color: white; border: none; border-radius: 12px; padding: 14px 24px; font-size: 15px; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.2s; font-family: 'Noto Sans JP', sans-serif; }
        .btn-red:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(239,68,68,0.4); }
      `}</style>
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "40px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 13, letterSpacing: 4, color: "#6366f1", textTransform: "uppercase", marginBottom: 12 }}>Smart Study</div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.4 }}>4-3 システム構成と<br />ネットワーク</h1>
          <p style={{ color: "#64748b", marginTop: 10, fontSize: 14 }}>全{ALL_QUESTIONS.length}問</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 32 }}>
          {[
            { label: "挑戦済み", value: totalAttempted, unit: "問", color: "#3b82f6" },
            { label: "要復習", value: reviewCount, unit: "問", color: "#f59e0b" },
            { label: "前回不正解", value: incorrectCount, unit: "問", color: "#ef4444" },
          ].map((s) => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "16px 12px", textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "#475569", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <button className="btn-primary" onClick={() => onStart("all")}>
            <BookOpen size={18} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            すべての問題（{ALL_QUESTIONS.length}問）
          </button>
          <button className="btn-red" onClick={() => onStart("incorrect")} disabled={incorrectCount === 0} style={{ opacity: incorrectCount === 0 ? 0.4 : 1 }}>
            <X size={18} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            前回不正解の問題（{incorrectCount}問）
          </button>
          <button className="btn-yellow" onClick={() => onStart("review")} disabled={reviewCount === 0} style={{ opacity: reviewCount === 0 ? 0.4 : 1 }}>
            <Star size={18} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            要復習の問題（{reviewCount}問）
          </button>
          <button className="btn-secondary" onClick={onHistory}>
            <List size={18} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            履歴・要復習一覧
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// QUIZ SCREEN
// ============================================================
function QuizScreen({ question, qIndex, total, selectedChoice, answered, isReview, onChoice, onNext, onToggleReview, onHome }) {
  const q = question;
  const isCorrect = answered && selectedChoice === q.correctIndex;

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "'Noto Sans JP', sans-serif", color: "#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700&family=Orbitron:wght@700&display=swap');
        * { box-sizing: border-box; }
        .choice-btn { width: 100%; text-align: left; background: rgba(255,255,255,0.04); border: 1.5px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 14px 16px; font-size: 14px; color: #cbd5e1; cursor: pointer; transition: all 0.15s; font-family: 'Noto Sans JP', sans-serif; line-height: 1.6; }
        .choice-btn:hover:not(:disabled) { background: rgba(99,102,241,0.15); border-color: #6366f1; color: #e2e8f0; }
        .choice-correct { background: rgba(34,197,94,0.15) !important; border-color: #22c55e !important; color: #86efac !important; }
        .choice-wrong { background: rgba(239,68,68,0.15) !important; border-color: #ef4444 !important; color: #fca5a5 !important; }
        .choice-reveal { background: rgba(34,197,94,0.08) !important; border-color: rgba(34,197,94,0.4) !important; color: #86efac !important; }
        .expl-box { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 16px; margin-top: 8px; font-size: 13px; color: #94a3b8; line-height: 1.7; }
        .key-point { background: rgba(99,102,241,0.1); border-left: 3px solid #6366f1; border-radius: 0 8px 8px 0; padding: 10px 14px; margin: 8px 0; font-size: 13px; color: #c7d2fe; line-height: 1.6; }
        .tbl { width: 100%; border-collapse: collapse; font-size: 12px; }
        .tbl th { background: rgba(99,102,241,0.2); color: #c7d2fe; padding: 8px 10px; text-align: left; border: 1px solid rgba(255,255,255,0.1); }
        .tbl td { padding: 7px 10px; border: 1px solid rgba(255,255,255,0.08); color: #94a3b8; vertical-align: top; }
        .tbl tr:nth-child(even) td { background: rgba(255,255,255,0.02); }
        .review-btn { background: none; border: 1.5px solid rgba(245,158,11,0.4); border-radius: 8px; padding: 8px 14px; color: #f59e0b; cursor: pointer; font-size: 13px; font-family: 'Noto Sans JP', sans-serif; transition: all 0.15s; }
        .review-btn.active { background: rgba(245,158,11,0.15); border-color: #f59e0b; }
        .review-btn:hover { background: rgba(245,158,11,0.1); }
        .next-btn { background: linear-gradient(90deg, #3b82f6, #6366f1); color: white; border: none; border-radius: 10px; padding: 14px 28px; font-size: 15px; font-weight: 600; cursor: pointer; font-family: 'Noto Sans JP', sans-serif; transition: all 0.2s; }
        .next-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(99,102,241,0.4); }
      `}</style>

      {/* Header */}
      <div style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={onHome} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
          <Home size={16} /> ホーム
        </button>
        <div style={{ fontSize: 13, color: "#64748b" }}>
          <span style={{ color: "#6366f1", fontWeight: 700 }}>{qIndex + 1}</span> / {total}
        </div>
        <div style={{ width: 72 }} />
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "rgba(255,255,255,0.08)" }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg, #3b82f6, #6366f1)", width: `${((qIndex + 1) / total) * 100}%`, transition: "width 0.3s" }} />
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "24px 20px 40px" }}>
        {/* Meta */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          <span style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 6, padding: "3px 10px", fontSize: 12, color: "#818cf8" }}>No.{q.id}</span>
          <span style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 6, padding: "3px 10px", fontSize: 12, color: "#6366f1" }}>{q.year}</span>
          <span style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "3px 10px", fontSize: 12, color: "#64748b" }}>{q.category}</span>
          {isReview && <span style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 6, padding: "3px 10px", fontSize: 12, color: "#f59e0b" }}>★ 要復習</span>}
        </div>

        {/* Question */}
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "20px", marginBottom: 20 }}>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{q.question}</p>
        </div>

        {/* Choices */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
          {q.choices.map((choice, idx) => {
            let cls = "choice-btn";
            if (answered) {
              if (idx === q.correctIndex) cls += " choice-reveal";
              else if (idx === selectedChoice && idx !== q.correctIndex) cls += " choice-wrong";
            }
            return (
              <button key={idx} className={cls} disabled={answered} onClick={() => onChoice(idx)}>
                <span style={{ fontWeight: 700, marginRight: 10, color: answered ? (idx === q.correctIndex ? "#22c55e" : idx === selectedChoice ? "#ef4444" : "#475569") : "#6366f1" }}>
                  {LABEL_MAP[idx]}
                </span>
                {choice}
              </button>
            );
          })}
        </div>

        {/* Answer result */}
        {answered && (
          <div style={{ marginBottom: 24 }}>
            <div style={{
              background: isCorrect ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
              border: `1px solid ${isCorrect ? "#22c55e" : "#ef4444"}`,
              borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, marginBottom: 16
            }}>
              {isCorrect ? <Check size={20} color="#22c55e" /> : <X size={20} color="#ef4444" />}
              <span style={{ fontWeight: 700, color: isCorrect ? "#22c55e" : "#ef4444", fontSize: 15 }}>
                {isCorrect ? "正解！" : `不正解　正答：${LABEL_MAP[q.correctIndex]}`}
              </span>
            </div>

            {/* Explanation */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: 20 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 15, color: "#c7d2fe", display: "flex", alignItems: "center", gap: 8 }}>
                <BookOpen size={16} /> 解説
              </h3>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>{q.explanation.summary}</p>

              {q.explanation.keyPoints?.map((kp, i) => (
                <div key={i} className="key-point">{kp}</div>
              ))}

              {q.table && (
                <div style={{ overflowX: "auto", marginTop: 16 }}>
                  <table className="tbl">
                    <thead>
                      <tr>{q.table.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {q.table.rows.map((row, i) => (
                        <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div style={{ marginTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 16 }}>
                <h4 style={{ margin: "0 0 10px", fontSize: 13, color: "#64748b" }}>各選択肢の解説</h4>
                {q.explanation.choices.map((c, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, fontSize: 13, lineHeight: 1.6 }}>
                    <span style={{ fontWeight: 700, minWidth: 28, color: c.correct ? "#22c55e" : "#ef4444" }}>
                      {c.label}{c.correct ? "○" : "×"}
                    </span>
                    <span style={{ color: "#94a3b8" }}>{c.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review toggle + Next */}
            <div style={{ display: "flex", gap: 12, marginTop: 16, alignItems: "center" }}>
              <button className={`review-btn${isReview ? " active" : ""}`} onClick={onToggleReview}>
                <Star size={14} style={{ display: "inline", marginRight: 6, verticalAlign: "middle" }} />
                {isReview ? "要復習を解除" : "要復習に追加"}
              </button>
              <button className="next-btn" style={{ marginLeft: "auto" }} onClick={onNext}>
                {qIndex === -1 ? "結果を見る" : "次の問題"}
                <ChevronRight size={16} style={{ display: "inline", marginLeft: 4, verticalAlign: "middle" }} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// RESULT SCREEN
// ============================================================
function ResultScreen({ correct, total, onRestart, onHome, onHistory }) {
  const pct = Math.round((correct / total) * 100);
  const color = pct >= 80 ? "#22c55e" : pct >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "'Noto Sans JP', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700&family=Orbitron:wght@700&display=swap');* { box-sizing: border-box; }`}</style>
      <div style={{ maxWidth: 420, width: "100%", textAlign: "center" }}>
        <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 11, letterSpacing: 4, color: "#6366f1", marginBottom: 20 }}>RESULT</div>
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "40px 32px", marginBottom: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 700, color, fontFamily: "'Orbitron', monospace", lineHeight: 1 }}>{pct}<span style={{ fontSize: 28 }}>%</span></div>
          <div style={{ fontSize: 18, color: "#64748b", marginTop: 12 }}>{correct} / {total} 問正解</div>
          <div style={{ marginTop: 20, padding: "12px 20px", background: pct >= 80 ? "rgba(34,197,94,0.1)" : pct >= 60 ? "rgba(245,158,11,0.1)" : "rgba(239,68,68,0.1)", borderRadius: 10, color, fontSize: 14, fontWeight: 600 }}>
            {pct >= 80 ? "素晴らしい！理解が深まっています 🎉" : pct >= 60 ? "あと少し！復習して完璧にしましょう 💪" : "基礎から復習しましょう 📚"}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button onClick={onRestart} style={{ background: "linear-gradient(90deg, #3b82f6, #6366f1)", color: "white", border: "none", borderRadius: 10, padding: "14px", fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "'Noto Sans JP', sans-serif" }}>
            <RotateCcw size={16} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            同じモードで再挑戦
          </button>
          <button onClick={onHistory} style={{ background: "rgba(255,255,255,0.06)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "14px", fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "'Noto Sans JP', sans-serif" }}>
            <List size={16} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            履歴を見る
          </button>
          <button onClick={onHome} style={{ background: "none", color: "#475569", border: "none", borderRadius: 10, padding: "14px", fontSize: 15, cursor: "pointer", fontFamily: "'Noto Sans JP', sans-serif" }}>
            <Home size={16} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
            ホームに戻る
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// HISTORY SCREEN
// ============================================================
function HistoryScreen({ history, reviews, onHome, onToggleReview }) {
  const [filter, setFilter] = useState("all");
  const filtered = ALL_QUESTIONS.filter((q) => {
    if (filter === "correct") return history[q.id]?.lastCorrect === true;
    if (filter === "incorrect") return history[q.id]?.lastCorrect === false;
    if (filter === "review") return reviews[q.id] === true;
    if (filter === "unattempted") return !history[q.id];
    return true;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "'Noto Sans JP', sans-serif", color: "#e2e8f0" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700&family=Orbitron:wght@700&display=swap');* { box-sizing: border-box; }.filter-btn { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 7px 14px; font-size: 13px; color: #64748b; cursor: pointer; font-family:'Noto Sans JP',sans-serif; transition: all 0.15s; }.filter-btn.active { background: rgba(99,102,241,0.2); border-color: #6366f1; color: #818cf8; }.filter-btn:hover { color: #94a3b8; }`}</style>
      <div style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "12px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onHome} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
          <Home size={16} /> ホーム
        </button>
        <span style={{ color: "#1e293b", fontSize: 20 }}>|</span>
        <span style={{ fontWeight: 700, fontSize: 15 }}>履歴・要復習一覧</span>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {[
            { key: "all", label: "すべて" },
            { key: "correct", label: "✓ 正解" },
            { key: "incorrect", label: "✗ 不正解" },
            { key: "review", label: "★ 要復習" },
            { key: "unattempted", label: "未挑戦" },
          ].map((f) => (
            <button key={f.key} className={`filter-btn${filter === f.key ? " active" : ""}`} onClick={() => setFilter(f.key)}>{f.label}</button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((q) => {
            const h = history[q.id];
            const rev = reviews[q.id];
            const lastCorrect = h?.lastCorrect;
            const statusColor = !h ? "#475569" : lastCorrect ? "#22c55e" : "#ef4444";
            const statusText = !h ? "未" : lastCorrect ? "正解" : "不正解";
            return (
              <div key={q.id} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ minWidth: 36, height: 36, borderRadius: 8, background: `${statusColor}22`, border: `1px solid ${statusColor}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: statusColor }}>
                  {statusText}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 2 }}>No.{q.id} — {q.category}</div>
                  <div style={{ fontSize: 14, color: "#e2e8f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{q.question.split("\n")[0].slice(0, 60)}{q.question.length > 60 ? "…" : ""}</div>
                  {h && <div style={{ fontSize: 11, color: "#475569", marginTop: 3 }}>{h.attempts}回挑戦 / {h.correctCount}回正解</div>}
                </div>
                <button
                  onClick={() => onToggleReview(q.id)}
                  style={{ background: rev ? "rgba(245,158,11,0.15)" : "none", border: `1px solid ${rev ? "#f59e0b" : "rgba(255,255,255,0.1)"}`, borderRadius: 8, padding: "6px 10px", color: rev ? "#f59e0b" : "#475569", cursor: "pointer", fontSize: 16, flexShrink: 0 }}
                  title={rev ? "要復習を解除" : "要復習に追加"}
                >
                  ★
                </button>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 40, color: "#475569" }}>該当する問題がありません</div>
          )}
        </div>
      </div>
    </div>
  );
}

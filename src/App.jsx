// npm install lucide-react recharts
import React, { useState, useEffect } from 'react';
import { ChevronRight, Home, RotateCcw, CheckCircle, XCircle, BookMarked } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    year: '過去問',
    title: '情報システムの処理形態',
    type: '最も不適切なものはどれか',
    question: 'システムに何らかの処理要求を送り終えてから、始めの結果が返ってくるまでの応答時間のことを何というか、次の情報処理システムの処理形態に関する説明として、最も不適切なものはどれか。',
    options: [
      { label: 'ア', text: '顧客のスマートフォンから、列車や航空機の座席予約を行えるようにするためには、OLTP（オンライントランザクション処理）が必要である。' },
      { label: 'イ', text: '全国店舗の現在の売上高・受注高を表示するために必要なのは、リモートバッチ処理である。' },
      { label: 'ウ', text: '店舗の閉店後に、その日の売上データを集計するのに必要なのはバッチ処理である。' },
      { label: 'エ', text: '工業用ロボットの自動運転システムや、航空管制システムのように、即座の対応が求められるシステムにはリアルタイム制御処理が必要である。' }
    ],
    correct: 'イ',
    explanation: {
      title: 'ここが重要',
      content: '本問では情報システムの処理形態について問われています。情報システムの処理形態を、処理のタイミングや応答速度で分類します。',
      details: [
        { answer: 'ア（○）', text: '列車や航空機の座席予約では、複数の顧客の予約が重複しないよう、整合性を保つ必要があります。したがってOLTPが必要になります。記述は適切です。' },
        { answer: 'イ（×）', text: '売上高や受注高は個々の取引ごとに、整合性を保ちながら記録される必要があります。したがってOLTPが必要になります。全国店舗のデータを集計するには通信回線が必要となりますが、バッチ処理では現在の状態を把握することができません。よって、記述は不適切です。' },
        { answer: 'ウ（○）', text: '1日分のデータを蓄積した後、夜間に売上を算出しています。したがってバッチ処理が必要になります。記述は適切です。' },
        { answer: 'エ（○）', text: '即座に処理を行い結果を返す必要があるシステムですので、リアルタイム制御処理が必要になります。よって、記述は適切です。' }
      ]
    }
  },
  {
    id: 2,
    year: '過去問',
    title: 'クライアントサーバシステム',
    type: '最も適切なものはどれか',
    question: '3階層クライアントサーバシステムに関する説明として、適切なものはどれか。',
    options: [
      { label: 'ア', text: 'ファンクション層では、ユーザからの入力受付機能を提供する。' },
      { label: 'イ', text: 'プレゼンテーション層では、データの加工処理を行う。' },
      { label: 'ウ', text: 'プレゼンテーション層、ファンクション層、データベース層は、別々のコンピュータに配置することも、同じコンピュータに配置することも出来る。' },
      { label: 'エ', text: 'ファンクション層とデータベース層は同じコンピュータに配置する必要がある。' }
    ],
    correct: 'ウ',
    explanation: {
      title: 'ここが重要',
      content: '本問ではクライアントサーバシステムについて問われています。情報処理システムの処理形態を、処理の分散で分けると、メインフレームに代表される集中処理と、クライアントサーバシステムに代表される分散処理に分類されます。',
      details: [
        { answer: 'ア（×）', text: 'ユーザからの入力受付機能を提供するのはプレゼンテーション層です。代表的な例はWebブラウザです。よって、記述は不適切です。' },
        { answer: 'イ（×）', text: 'データの加工処理を行うのはファンクション層です。アプリケーションサーバが代表的な例で、アプリケーション層とも呼ばれます。よって、記述は不適切です。' },
        { answer: 'ウ（○）', text: '3階層システムにおけるプレゼンテーション層、ファンクション層、データベース層は論理的な区分であるため、物理的な配置には制約はありません。1台のコンピュータに配置することも、別々のコンピュータに配置することも可能です。よって、記述は適切です。' },
        { answer: 'エ（×）', text: 'ウの解説の通り、3つの階層は論理的な区分であるため、物理的な配置には制限はありません。よって、記述は不適切です。' }
      ]
    }
  },
  {
    id: 3,
    year: '過去問',
    title: 'ネットワークの負荷分散システム',
    type: '最も適切なものはどれか',
    question: 'ネットワークの負荷分散システムに関する記述として、最も適切なものはどれか。',
    options: [
      { label: 'ア', text: 'ロードバランサの負荷分散方式の１つであるアダプティブ方式とは、事前に設定された割り当て比率に応じて、クライアントからのリクエストを振り分ける方式のことである。' },
      { label: 'イ', text: 'ロードバランサの負荷分散方式の１つであるラウンドロビン方式は、応答時間が短いサーバにリクエストを振り分ける比率を多くする方式である。' },
      { label: 'ウ', text: 'ロードバランサは、外部から送られてくるデータや処理要求を、複数のサーバに振り分け、一台あたりの負荷を抑える装置である。' },
      { label: 'エ', text: 'ロードバランサとは、複数のプロバイダと契約し、インターネット回線の冗長化を行う際に用いられる装置である。' }
    ],
    correct: 'ウ',
    explanation: {
      title: 'ここが重要',
      content: '本問では負荷分散システムで使われる装置である、ロードバランサについて問われています。ロードバランサは、外部から送られてくるデータや処理要求を、複数のサーバに振り分け、一台あたりの負荷を抑える装置です。',
      details: [
        { answer: 'ア（×）', text: 'アダプティブ方式とは、サーバの変化や状況に合わせて振り分ける方式です。サーバ応答時間、サーバへのコネクション数、サーバ統計値をトータル的に組み合わせて、負荷を分散します。よって、不適切です。' },
        { answer: 'イ（×）', text: 'ラウンドロビン方式とは、クライアントからのリクエストをサーバに均等に振り分ける方式です。よって、記述は不適切です。' },
        { answer: 'ウ（○）', text: 'この記述はロードバランサの記述になります。よって、正解となります。' },
        { answer: 'エ（×）', text: '複数のプロバイダと契約し、インターネット回線の冗長化を行う際に用いられる装置は、マルチホーミングです。よって、記述は不適切です。' }
      ]
    }
  },
  {
    id: 4,
    year: '過去問',
    title: '情報システムの性能1',
    type: '語句の組み合わせ',
    question: 'システムに何らかの処理要求を送り終えてから、始めの結果が返ってくるまでの応答時間のことを（Ａ）という。一方、処理要求の入力を開始してから、全ての処理結果が出力されるまでの時間のことを（Ｂ）という。単位時間あたりに実行される処理件数を（Ｃ）という。例えば、1時間あたりに実行されるトランザクション数などが（Ｃ）に当たる。ベンチマークテストで処理速度を測定する単位の一つである（Ｄ）は、1秒間に実行できる浮動小数点演算の数を表したものである。',
    options: [
      { label: 'ア', text: 'Ａ：レスポンスタイム　Ｂ：ターンアラウンドタイム Ｃ：オーバーヘッド　Ｄ：FLOPS' },
      { label: 'イ', text: 'Ａ：レスポンスタイム　Ｂ：ターンアラウンドタイム Ｃ：スループット　Ｄ：FLOPS' },
      { label: 'ウ', text: 'Ａ：ターンアラウンドタイム　Ｂ：レスポンスタイム Ｃ：オーバーヘッド　Ｄ：MIPS' },
      { label: 'エ', text: 'Ａ：ターンアラウンドタイム　Ｂ：レスポンスタイム Ｃ：スループット　Ｄ：MIPS' }
    ],
    correct: 'イ',
    explanation: {
      title: 'ここが重要',
      content: '本問では情報システムの性能に関する基本的な用語について問われています。',
      details: [
        { answer: 'Ａ：レスポンスタイム', text: '処理要求を送ってから、始めの結果が返ってくるまでの応答時間です。' },
        { answer: 'Ｂ：ターンアラウンドタイム', text: '処理要求の入力を開始してから、全ての処理結果が出力されるまでの時間です。' },
        { answer: 'Ｃ：スループット', text: '単位時間あたりに実行される処理件数を表します。例えば、1時間あたりに実行されるトランザクション数などがスループットの例です。' },
        { answer: 'Ｄ：FLOPS', text: '（Floating point number Operations Per Second）は、コンピュータの処理速度をあらわす単位の一つで、1秒間に実行できる浮動小数点演算の数を表したものです。' }
      ]
    }
  },
  {
    id: 5,
    year: '過去問',
    title: '情報システムの性能2',
    type: '最も不適切なものはどれか',
    question: '情報システムの性能に関する説明として、最も不適切なものはどれか。',
    options: [
      { label: 'ア', text: 'ある処理を行うために、間接的・付加的に必要となる処理やシステムリソースのことをオーバーヘッドという。' },
      { label: 'イ', text: '1台のコンピュータで同時に複数の処理を並行して行う機能のことをマルチタスクという。マルチタスクでは、例えば、同時に複数のアプリケーションを実行することができる。' },
      { label: 'ウ', text: 'サイクルタイムとは、繰り返される一連の作業プロセスにおいて、その一周期にかかる時間のことである。' },
      { label: 'エ', text: 'CPUが記憶装置にデータを書き込み、読み出しを行うのに必要な時間のことをレスポンスタイムという。' }
    ],
    correct: 'エ',
    explanation: {
      title: 'ここが重要',
      content: '本問では情報システムの性能を表す用語について問われています。',
      details: [
        { answer: 'ア（○）', text: 'オーバーヘッドは間接的・追加的な処理を指す場合と、それにより消費されるシステムリソースを指す場合があります。記述は適切です。' },
        { answer: 'イ（○）', text: 'この記述はマルチタスクのことを示しており、記述は適切です。' },
        { answer: 'ウ（○）', text: 'この記述はサイクルタイムのことを示しており、記述は適切です。' },
        { answer: 'エ（×）', text: 'この記述はアクセスタイムのことを示しており、記述は不適切です。レスポンスタイムは、処理要求を送ってから、始めの結果が返ってくるまでの応答時間のことです。' }
      ]
    }
  },
  {
    id: 6,
    year: '過去問',
    title: '通信品質の指標',
    type: '最も適切なものはどれか',
    question: '通信品質の指標に関する記述として、最も適切なものはどれか。',
    options: [
      { label: 'ア', text: 'レイテンシとは、単位時間あたりに実行される処理件数のことである。' },
      { label: 'イ', text: 'レイテンシが小さいと、データの送信と到着に時間がかかるため、スループットが低下する可能性がある。' },
      { label: 'ウ', text: 'ジッタとは、デジタル信号の品質を示す指標のひとつで、信号を伝送する際に生じる時間軸方向のズレや揺らぎのことである。' },
      { label: 'エ', text: 'ジッタが大きい環境でPing値を連続で測定すると、Ping値の最大値と最小値の差は小さくなる。' }
    ],
    correct: 'ウ',
    explanation: {
      title: 'ここが重要',
      content: '本問では通信品質の指標である、レイテンシとジッタについて問われています。',
      details: [
        { answer: 'ア（×）', text: '単位時間あたりに実行される処理件数とは、スループットのことです。よって、不適切です。' },
        { answer: 'イ（×）', text: 'レイテンシが大きいと、データの送信と到着に時間がかかるため、スループットが低下する可能性があります。よって、記述は不適切です。' },
        { answer: 'ウ（○）', text: 'この記述はジッタの記述になります。よって、正解となります。' },
        { answer: 'エ（×）', text: 'ジッタとは、Ping値の最大値と最小値の差のことです。よって、ジッタが大きいとは、つまりPing値の最大値と最小値の差が大きくなることを意味します。' }
      ]
    }
  },
  {
    id: 7,
    year: '過去問',
    title: '情報システムの信頼性',
    type: '最も不適切なものはどれか',
    question: '情報システムの信頼性に関する説明として、最も不適切なものはどれか。',
    options: [
      { label: 'ア', text: '信頼性は平均故障間隔（MTBF）という指標で評価される。MTBFは故障を修理して回復してから、次の故障が発生するまでの平均時間を表す。' },
      { label: 'イ', text: '保守性は平均修理時間（MTTR）という指標で評価される。MTTRは故障が発生した場合に、修理にかかる平均時間を表す。' },
      { label: 'ウ', text: '可用性は稼働率という指標で評価される。稼働率はシステムの運用時間に占める、稼働時間の割合を表す。' },
      { label: 'エ', text: 'フェールセーフとは、故障が発生した際に、処理を中断することなく機能を維持するシステム構成を表す。' }
    ],
    correct: 'エ',
    explanation: {
      title: 'ここが重要',
      content: '本問では情報システムの信頼性を表す用語について問われています。情報システムの信頼性を評価するときに利用されるRAS、つまりReliability（信頼性）、Availability（可用性）、Serviceability（保守性）について確認します。',
      details: [
        { answer: 'ア（○）', text: '信頼性は平均故障間隔（MTBF）で評価されます。MTBF＝稼働時間の合計÷故障回数ですから、選択肢の記述は適切です。' },
        { answer: 'イ（○）', text: '保守性は平均修理時間（MTTR）で評価されます。MTTR＝修理時間の合計÷故障回数ですから、選択肢の記述は適切です。' },
        { answer: 'ウ（○）', text: '可用性は稼働率で評価されます。稼働率＝稼働時間の合計÷運用時間ですから、選択肢の記述は適切です。' },
        { answer: 'エ（×）', text: 'この記述はフェールソフトのことを示しており、記述は不適切です。フェールセーフは、故障や障害が発生した場合にシステムを安全な方向に動作させる設計概念のことです。' }
      ]
    }
  },
  {
    id: 8,
    year: '過去問',
    title: '信頼性の計算',
    type: '計算問題',
    question: 'あるシステムの運用経過が示されている。このシステムの平均故障間隔（MTBF）について最も適切なものを選べ。稼働時間：120時間→故障（修理12時間）→100時間→故障（修理18時間）→140時間→故障（修理10時間）',
    options: [
      { label: 'ア', text: '120時間' },
      { label: 'イ', text: '123時間' },
      { label: 'ウ', text: '128時間' },
      { label: 'エ', text: '130時間' }
    ],
    correct: 'ア',
    explanation: {
      title: 'ここが重要',
      content: '本問では情報システムの信頼性を表すMTBF（Mean Time Between Failure：平均故障間隔）の計算方法について問われています。MTBFは、故障が発生した場合に、故障を修理して回復してから、次の故障が発生するまでの平均時間を表しますので、次の式で求めることができます。MTBF ＝ 稼働時間の合計 ÷ 故障回数',
      details: [
        { answer: '計算', text: '稼働時間は120時間、100時間、140時間で合計360時間です。故障は全部で3回発生しています。したがって、MTBF ＝ 360時間÷3回 ＝ 120時間となります。修理時間の長さは、MTBFの計算上は関係ありません。' }
      ]
    }
  },
  {
    id: 9,
    year: '過去問',
    title: '可用性の計算',
    type: '計算問題',
    question: 'あるシステムの運用経過が示されている。このシステムの稼働率について最も適切なものを選べ。稼働時間：120時間→故障（修理12時間）→100時間→故障（修理18時間）→140時間→故障（修理10時間）',
    options: [
      { label: 'ア', text: '75%' },
      { label: 'イ', text: '80%' },
      { label: 'ウ', text: '85%' },
      { label: 'エ', text: '90%' }
    ],
    correct: 'エ',
    explanation: {
      title: 'ここが重要',
      content: '本問では情報システムの可用性を表す稼働率の計算方法について問われています。稼働率は、システムの運用時間に占める、稼働時間の割合です。式で表すと、稼働率 ＝ 稼働時間の合計 ÷ 運用時間 となります。',
      details: [
        { answer: '計算', text: '稼働時間は、120時間、100時間、140時間で合計360時間です。故障（修理）時間は12時間、18時間、10時間で合計40時間です。運用時間は全ての時間の合計で400時間です。したがって、稼働率 ＝ 稼働時間の合計 ÷ 運用時間 ＝ 360時間 ÷ 400時間 ＝ 90（％）となります。' }
      ]
    }
  }
];

export default function App() {
  const [view, setView] = useState('start'); // start, question, explanation, history
  const [mode, setMode] = useState(null); // all, incorrect, review
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [history, setHistory] = useState({});
  const [reviewFlags, setReviewFlags] = useState({});
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // LocalStorage管理
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('questionHistory');
      const savedReview = localStorage.getItem('reviewFlags');
      if (savedHistory) setHistory(JSON.parse(savedHistory));
      if (savedReview) setReviewFlags(JSON.parse(savedReview));
    } catch (e) {
      console.error('LocalStorage読み込みエラー:', e);
    }
  }, []);

  const saveHistory = (newHistory) => {
    try {
      localStorage.setItem('questionHistory', JSON.stringify(newHistory));
      console.log('履歴を保存しました:', newHistory);
    } catch (e) {
      console.error('LocalStorage保存エラー:', e);
    }
  };

  const saveReview = (newReview) => {
    try {
      localStorage.setItem('reviewFlags', JSON.stringify(newReview));
      console.log('要復習フラグを保存しました:', newReview);
    } catch (e) {
      console.error('LocalStorage保存エラー:', e);
    }
  };

  const getFilteredQuestions = () => {
    if (mode === 'all') return QUESTIONS;
    if (mode === 'incorrect') {
      return QUESTIONS.filter(q => {
        const h = history[q.id];
        return h && !h.correct;
      });
    }
    if (mode === 'review') {
      return QUESTIONS.filter(q => reviewFlags[q.id]);
    }
    return [];
  };

  const handleStartQuiz = (selectedMode) => {
    setMode(selectedMode);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setView('question');
    console.log('クイズを開始:', selectedMode);
  };

  const handleAnswerSelect = (optionLabel) => {
    setSelectedAnswer(optionLabel);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;
    
    const currentQuestion = getFilteredQuestions()[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct;
    
    const newHistory = {
      ...history,
      [currentQuestion.id]: {
        answer: selectedAnswer,
        correct: isCorrect,
        timestamp: new Date().toISOString()
      }
    };
    
    setHistory(newHistory);
    saveHistory(newHistory);
    console.log('回答を保存:', currentQuestion.id, isCorrect);
    
    setView('explanation');
  };

  const handleToggleReview = (questionId) => {
    const newReview = { ...reviewFlags };
    newReview[questionId] = !newReview[questionId];
    setReviewFlags(newReview);
    saveReview(newReview);
    console.log('要復習フラグを切り替え:', questionId, newReview[questionId]);
  };

  const handleNextQuestion = () => {
    const filtered = getFilteredQuestions();
    if (currentQuestionIndex + 1 < filtered.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setView('question');
    } else {
      setView('start');
      setMode(null);
    }
  };

  const handleGoHome = () => {
    setView('start');
    setMode(null);
    setSelectedAnswer(null);
    setCurrentQuestionIndex(0);
  };

  const handleViewHistory = () => {
    setView('history');
  };

  const handleResetData = () => {
    if (confirm('すべての履歴と要復習フラグをリセットしてもよろしいですか？')) {
      const emptyHistory = {};
      const emptyReview = {};
      QUESTIONS.forEach(q => {
        emptyHistory[q.id] = { answer: null, correct: null, timestamp: null };
        emptyReview[q.id] = false;
      });
      setHistory(emptyHistory);
      setReviewFlags(emptyReview);
      saveHistory(emptyHistory);
      saveReview(emptyReview);
      console.log('データをリセットしました');
    }
  };

  // スタート画面
  if (view === 'start') {
    const correctCount = Object.values(history).filter(h => h?.correct).length;
    const totalCount = Object.values(history).filter(h => h?.answer).length;
    const reviewCount = Object.values(reviewFlags).filter(r => r).length;
    const incorrectCount = Object.values(history).filter(h => h?.answer && !h?.correct).length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 mt-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">スマート問題集</h1>
            <p className="text-lg text-gray-600">4-3 システム構成とネットワーク</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-gray-600 text-sm">正解数</p>
              <p className="text-3xl font-bold text-green-600">{correctCount}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-gray-600 text-sm">不正解数</p>
              <p className="text-3xl font-bold text-red-600">{incorrectCount}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-gray-600 text-sm">要復習</p>
              <p className="text-3xl font-bold text-yellow-600">{reviewCount}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-gray-600 text-sm">実施済み</p>
              <p className="text-3xl font-bold text-blue-600">{totalCount}</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <button
              onClick={() => handleStartQuiz('all')}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition flex items-center justify-between px-6"
            >
              <span>すべての問題を出題</span>
              <ChevronRight className="w-6 h-6" />
            </button>
            <button
              onClick={() => handleStartQuiz('incorrect')}
              disabled={incorrectCount === 0}
              className="w-full bg-red-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition flex items-center justify-between px-6 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <span>前回不正解の問題のみ ({incorrectCount}問)</span>
              <ChevronRight className="w-6 h-6" />
            </button>
            <button
              onClick={() => handleStartQuiz('review')}
              disabled={reviewCount === 0}
              className="w-full bg-yellow-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-yellow-700 transition flex items-center justify-between px-6 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <span>要復習の問題のみ ({reviewCount}問)</span>
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleViewHistory}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition flex items-center justify-between px-6"
            >
              <span>履歴を確認</span>
              <BookMarked className="w-5 h-5" />
            </button>
            <button
              onClick={handleResetData}
              className="w-full bg-gray-600 text-white py-3 rounded-lg font-bold hover:bg-gray-700 transition"
            >
              データをリセット
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 問題出題画面
  if (view === 'question') {
    const filtered = getFilteredQuestions();
    if (filtered.length === 0) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl text-gray-600 mb-4">該当する問題がありません</p>
            <button
              onClick={handleGoHome}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700"
            >
              トップに戻る
            </button>
          </div>
        </div>
      );
    }

    const currentQuestion = filtered[currentQuestionIndex];
    const questionProgress = `${currentQuestionIndex + 1} / ${filtered.length}`;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6 mt-6">
            <button
              onClick={handleGoHome}
              className="flex items-center text-blue-600 hover:text-blue-800 font-bold"
            >
              <Home className="w-5 h-5 mr-1" />
              ホーム
            </button>
            <span className="text-gray-600 font-bold">{questionProgress}</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">問題 {currentQuestion.id}</h2>
                <p className="text-sm text-gray-600 mt-1">{currentQuestion.year}</p>
              </div>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                {currentQuestion.type}
              </span>
            </div>

            <h3 className="text-lg font-bold text-gray-700 mb-4">{currentQuestion.title}</h3>
            <p className="text-gray-700 mb-8 text-base leading-relaxed">{currentQuestion.question}</p>

            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(option.label)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    selectedAnswer === option.label
                      ? 'bg-blue-100 border-blue-600'
                      : 'bg-gray-50 border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <span className="font-bold text-gray-800">{option.label}：</span>
                  <span className="text-gray-700">{option.text}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
              className="w-full mt-8 bg-green-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              回答を送信
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 解説画面
  if (view === 'explanation') {
    const filtered = getFilteredQuestions();
    const currentQuestion = filtered[currentQuestionIndex];
    const questionHistory = history[currentQuestion.id];
    const isCorrect = questionHistory?.correct;
    const selectedAnswerOption = currentQuestion.options.find(o => o.label === questionHistory?.answer);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6 mt-6">
            <button
              onClick={handleGoHome}
              className="flex items-center text-blue-600 hover:text-blue-800 font-bold"
            >
              <Home className="w-5 h-5 mr-1" />
              ホーム
            </button>
            <span className="text-gray-600 font-bold">{`${currentQuestionIndex + 1} / ${filtered.length}`}</span>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <div className="mb-6">
              {isCorrect ? (
                <div className="flex items-center text-green-600 mb-4">
                  <CheckCircle className="w-8 h-8 mr-2" />
                  <span className="text-2xl font-bold">正解！</span>
                </div>
              ) : (
                <div className="flex items-center text-red-600 mb-4">
                  <XCircle className="w-8 h-8 mr-2" />
                  <span className="text-2xl font-bold">不正解</span>
                </div>
              )}
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <p className="text-sm text-gray-600 mb-2">あなたの回答：</p>
              <p className="font-bold text-gray-800 mb-2">{questionHistory?.answer}</p>
              <p className="text-gray-700">{selectedAnswerOption?.text}</p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg mb-6 border-l-4 border-yellow-500">
              <p className="text-sm text-gray-600 mb-2">正解：</p>
              <p className="font-bold text-gray-800">{currentQuestion.correct}</p>
            </div>

            <div className="mb-8">
              <h4 className="text-lg font-bold text-gray-800 mb-4 border-b-2 border-blue-600 pb-2">
                {currentQuestion.explanation.title}
              </h4>
              <p className="text-gray-700 mb-6">{currentQuestion.explanation.content}</p>

              <div className="space-y-4">
                {currentQuestion.explanation.details.map((detail, idx) => (
                  <div key={idx} className="bg-gray-100 p-4 rounded-lg">
                    <p className="font-bold text-gray-800 mb-2">{detail.answer}</p>
                    <p className="text-gray-700">{detail.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={reviewFlags[currentQuestion.id] || false}
                  onChange={() => handleToggleReview(currentQuestion.id)}
                  className="w-5 h-5 text-yellow-600"
                />
                <span className="ml-3 text-gray-700 font-bold">要復習にする</span>
              </label>
            </div>

            <button
              onClick={handleNextQuestion}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition flex items-center justify-between px-6"
            >
              <span>次の問題へ</span>
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 履歴表示画面
  if (view === 'history') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6 mt-6">
            <h1 className="text-3xl font-bold text-gray-800">履歴一覧</h1>
            <button
              onClick={handleGoHome}
              className="flex items-center text-blue-600 hover:text-blue-800 font-bold"
            >
              <Home className="w-5 h-5 mr-1" />
              ホーム
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">問題</th>
                  <th className="px-6 py-4 text-left font-bold">タイトル</th>
                  <th className="px-6 py-4 text-left font-bold">回答</th>
                  <th className="px-6 py-4 text-left font-bold">結果</th>
                  <th className="px-6 py-4 text-left font-bold">要復習</th>
                </tr>
              </thead>
              <tbody>
                {QUESTIONS.map((question) => {
                  const h = history[question.id];
                  const hasAnswer = h?.answer;
                  const isReview = reviewFlags[question.id];

                  return (
                    <tr key={question.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 font-bold text-gray-800">{question.id}</td>
                      <td className="px-6 py-4 text-gray-700">{question.title}</td>
                      <td className="px-6 py-4 text-gray-700">{h?.answer || '-'}</td>
                      <td className="px-6 py-4">
                        {!hasAnswer ? (
                          <span className="text-gray-500">-</span>
                        ) : h.correct ? (
                          <span className="flex items-center text-green-600 font-bold">
                            <CheckCircle className="w-5 h-5 mr-1" />
                            正解
                          </span>
                        ) : (
                          <span className="flex items-center text-red-600 font-bold">
                            <XCircle className="w-5 h-5 mr-1" />
                            不正解
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {isReview && (
                          <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
                            要復習
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button
            onClick={handleGoHome}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
          >
            トップに戻る
          </button>
        </div>
      </div>
    );
  }
}

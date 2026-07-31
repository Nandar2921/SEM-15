/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserRole, ExamAnswer } from './types';
import {
  CURRENT_STUDENT,
  CURRENT_TEACHER,
  CURRENT_ADMIN,
  CURRENT_PRINCIPAL,
  EXAM_SCHEDULES,
  PHYSICS_QUESTIONS,
  MOCK_STUDENT_SESSIONS,
  RECENT_VIOLATION_LOGS,
  MOCK_EXAM_RESULTS,
  MOCK_STUDENTS_LIST,
  MOCK_TEACHERS_LIST,
  MOCK_CLASSES,
  MOCK_SUBJECTS,
} from './data/mockData';

import { AppHeader } from './components/AppHeader';
import { MobileFrame } from './components/MobileFrame';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { StudentDashboard } from './components/StudentDashboard';
import { ExamScheduleScreen } from './components/ExamScheduleScreen';
import { TokenInputModal } from './components/TokenInputModal';
import { ExamInstructionsScreen } from './components/ExamInstructionsScreen';
import { ActiveExamScreen } from './components/ActiveExamScreen';
import { ViolationWarningModal } from './components/ViolationWarningModal';
import { ExamFinishModal } from './components/ExamFinishModal';
import { ExamHistoryScreen } from './components/ExamHistoryScreen';

import { TeacherDashboard } from './components/TeacherDashboard';
import { TeacherExamBuilderScreen } from './components/TeacherExamBuilderScreen';
import { TeacherMonitoringScreen } from './components/TeacherMonitoringScreen';
import { TeacherViolationsScreen } from './components/TeacherViolationsScreen';
import { TeacherResultsScreen } from './components/TeacherResultsScreen';

import { AdminDashboard } from './components/AdminDashboard';
import { AdminAccountsScreen } from './components/AdminAccountsScreen';
import { AdminMasterDataScreen } from './components/AdminMasterDataScreen';
import { AdminExamManagerScreen } from './components/AdminExamManagerScreen';
import { PrincipalDashboard } from './components/PrincipalDashboard';

export default function App() {
  const [role, setRole] = useState<UserRole>('siswa');
  const [activeScreen, setActiveScreen] = useState<string>('splash');
  const [isMobileFrame, setIsMobileFrame] = useState<boolean>(true);

  // Modals state
  const [isTokenModalOpen, setIsTokenModalOpen] = useState<boolean>(false);
  const [isViolationModalOpen, setIsViolationModalOpen] = useState<boolean>(false);
  const [violationCount, setViolationCount] = useState<number>(0);

  // Selected active exam
  const [selectedExam, setSelectedExam] = useState(EXAM_SCHEDULES[0]);

  // Handle triggering a anti-cheat violation
  const handleTriggerViolation = () => {
    setViolationCount((prev) => {
      const nextCount = prev + 1;
      setIsViolationModalOpen(true);
      return nextCount;
    });
  };

  const handleTeacherUnlock = () => {
    setViolationCount(0);
    setIsViolationModalOpen(false);
  };

  const handleTokenValid = (token: string) => {
    setIsTokenModalOpen(false);
    setActiveScreen('instructions');
  };

  const handleSubmitExam = (answers: Record<number, ExamAnswer>) => {
    setActiveScreen('finish');
  };

  const renderCurrentScreen = () => {
    switch (activeScreen) {
      case 'splash':
        return <SplashScreen onStart={() => setActiveScreen('login')} />;

      case 'login':
        return (
          <LoginScreen
            onLoginSuccess={(selectedRole) => {
              setRole(selectedRole);
              if (selectedRole === 'siswa') {
                setActiveScreen('dashboard');
              } else if (selectedRole === 'guru') {
                setActiveScreen('teacher_dashboard');
              } else if (selectedRole === 'admin') {
                setActiveScreen('admin_dashboard');
              } else if (selectedRole === 'kepala_sekolah') {
                setActiveScreen('principal_dashboard');
              }
            }}
          />
        );

      case 'dashboard':
        return (
          <StudentDashboard
            student={CURRENT_STUDENT}
            activeExam={EXAM_SCHEDULES[0]}
            onNavigate={(screen) => setActiveScreen(screen)}
            onOpenTokenModal={() => setIsTokenModalOpen(true)}
          />
        );

      case 'schedule':
        return (
          <ExamScheduleScreen
            schedules={EXAM_SCHEDULES}
            onSelectExam={(exam) => {
              setSelectedExam(exam);
              if (exam.status === 'completed') {
                setActiveScreen('history');
              } else if (exam.tokenRequired) {
                setIsTokenModalOpen(true);
              } else {
                setActiveScreen('instructions');
              }
            }}
            onOpenTokenModal={() => setIsTokenModalOpen(true)}
            onBackToDashboard={() => setActiveScreen('dashboard')}
          />
        );

      case 'instructions':
        return (
          <ExamInstructionsScreen
            exam={selectedExam}
            onStartExam={() => setActiveScreen('exam')}
            onBack={() => setActiveScreen('dashboard')}
          />
        );

      case 'exam':
        return (
          <ActiveExamScreen
            exam={selectedExam}
            questions={PHYSICS_QUESTIONS}
            violationCount={violationCount}
            onTriggerViolation={handleTriggerViolation}
            onSubmitExam={handleSubmitExam}
          />
        );

      case 'finish':
        return (
          <ExamFinishModal
            examTitle={selectedExam.title}
            violationsCount={violationCount}
            onGoToHistory={() => setActiveScreen('history')}
            onGoToDashboard={() => setActiveScreen('dashboard')}
          />
        );

      case 'history':
        return (
          <ExamHistoryScreen
            results={MOCK_EXAM_RESULTS}
            onBack={() => setActiveScreen('dashboard')}
          />
        );

      // Teacher Views
      case 'teacher_dashboard':
        return (
          <TeacherDashboard
            teacher={CURRENT_TEACHER}
            sessions={MOCK_STUDENT_SESSIONS}
            onNavigate={(screen) => setActiveScreen(screen)}
          />
        );

      case 'teacher_builder':
        return (
          <TeacherExamBuilderScreen
            onBack={() => setActiveScreen('teacher_dashboard')}
          />
        );

      case 'teacher_monitoring':
        return (
          <TeacherMonitoringScreen
            sessions={MOCK_STUDENT_SESSIONS}
            onUnlockStudent={(id) => alert(`Siswa ID: ${id} berhasil dibuka kuncinya oleh pengawas!`)}
            onResetStudentDevice={(id) => alert(`Sesi perangkat siswa ID: ${id} telah di-reset.`)}
            onBack={() => setActiveScreen('teacher_dashboard')}
          />
        );

      case 'teacher_violations':
        return (
          <TeacherViolationsScreen
            logs={RECENT_VIOLATION_LOGS}
            onBack={() => setActiveScreen('teacher_dashboard')}
          />
        );

      case 'teacher_results':
        return (
          <TeacherResultsScreen
            onBack={() => setActiveScreen('teacher_dashboard')}
          />
        );

      // Admin Views
      case 'admin_dashboard':
        return (
          <AdminDashboard
            admin={CURRENT_ADMIN}
            onNavigate={(screen) => setActiveScreen(screen)}
          />
        );

      case 'admin_accounts':
        return (
          <AdminAccountsScreen
            students={MOCK_STUDENTS_LIST}
            teachers={MOCK_TEACHERS_LIST}
            onBack={() => setActiveScreen('admin_dashboard')}
          />
        );

      case 'admin_master_data':
        return (
          <AdminMasterDataScreen
            classes={MOCK_CLASSES}
            subjects={MOCK_SUBJECTS}
            onBack={() => setActiveScreen('admin_dashboard')}
          />
        );

      case 'admin_exam_manager':
        return (
          <AdminExamManagerScreen
            schedules={EXAM_SCHEDULES}
            onBack={() => setActiveScreen('admin_dashboard')}
          />
        );

      // Principal Views
      case 'principal_dashboard':
        return (
          <PrincipalDashboard
            principal={CURRENT_PRINCIPAL}
            onNavigate={(screen) => setActiveScreen(screen)}
          />
        );

      default:
        return (
          <StudentDashboard
            student={CURRENT_STUDENT}
            activeExam={EXAM_SCHEDULES[0]}
            onNavigate={(screen) => setActiveScreen(screen)}
            onOpenTokenModal={() => setIsTokenModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Top Controls Header */}
      <AppHeader
        currentRole={role}
        onRoleChange={setRole}
        activeScreen={activeScreen}
        onScreenChange={setActiveScreen}
        isMobileFrame={isMobileFrame}
        onToggleFrame={() => setIsMobileFrame(!isMobileFrame)}
        onTriggerViolation={handleTriggerViolation}
        violationCount={violationCount}
      />

      {/* Main View Shell */}
      <main className="flex-1 flex flex-col">
        <MobileFrame
          isMobileFrame={isMobileFrame}
          onToggleFrame={() => setIsMobileFrame(!isMobileFrame)}
          activeScreenName={activeScreen}
          simulatedViolationsCount={violationCount}
          onSimulateViolation={handleTriggerViolation}
        >
          {renderCurrentScreen()}
        </MobileFrame>
      </main>

      {/* Global Modals */}
      <TokenInputModal
        isOpen={isTokenModalOpen}
        onClose={() => setIsTokenModalOpen(false)}
        onTokenValid={handleTokenValid}
      />

      <ViolationWarningModal
        isOpen={isViolationModalOpen}
        violationCount={violationCount}
        maxViolations={3}
        onDismiss={() => setIsViolationModalOpen(false)}
        onTeacherUnlock={handleTeacherUnlock}
      />
    </div>
  );
}

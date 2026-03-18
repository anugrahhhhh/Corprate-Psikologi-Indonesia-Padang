-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Mar 07, 2026 at 10:18 PM
-- Server version: 8.0.30
-- PHP Version: 8.2.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `biro_psikologi`
--

-- --------------------------------------------------------

--
-- Table structure for table `advantages`
--

CREATE TABLE `advantages` (
  `id` varchar(36) NOT NULL,
  `title` varchar(100) NOT NULL,
  `description` text,
  `icon` varchar(100) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `order_number` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `advantages`
--

INSERT INTO `advantages` (`id`, `title`, `description`, `icon`, `is_active`, `order_number`) VALUES
('1558bbd1-eda4-4e99-88bc-94ef65ec17e2', 'Pendekatan Empati', 'Kami mendengarkan dengan hati untuk memberikan solusi yang paling sesuai dengan kebutuhan Anda.', 'Heart', 1, 4),
('25df3b55-67d2-4c24-bd28-570697468689', 'Berbasis Teknologi', 'Integrasi AI membantu mempercepat respon dan memudahkan akses bantuan psikologis.', 'Cpu', 1, 3),
('3eb20772-660b-4958-a952-f54f47860a7d', 'Psikolog Berlisensi', 'Seluruh tim kami adalah profesional yang memiliki izin praktik resmi dan berpengalaman.', 'UserCheck', 1, 1),
('aba080ac-54e5-41c2-9a52-2dfa39f743d2', 'Kerahasiaan Terjamin', 'Privasi Anda adalah prioritas utama kami. Seluruh data dan sesi konsultasi bersifat rahasia.', 'Lock', 1, 2);

-- --------------------------------------------------------

--
-- Table structure for table `alembic_version`
--

CREATE TABLE `alembic_version` (
  `version_num` varchar(32) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `alembic_version`
--

INSERT INTO `alembic_version` (`version_num`) VALUES
('003');

-- --------------------------------------------------------

--
-- Table structure for table `articles`
--

CREATE TABLE `articles` (
  `id` varchar(36) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `excerpt` text NOT NULL,
  `author_name` varchar(100) NOT NULL,
  `psychologist_validator` varchar(100) DEFAULT NULL,
  `source_url` varchar(500) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `rejection_reason` text,
  `reference` text,
  `author_id` varchar(36) DEFAULT NULL,
  `validated_by` varchar(36) DEFAULT NULL,
  `validated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `articles`
--

INSERT INTO `articles` (`id`, `title`, `slug`, `content`, `excerpt`, `author_name`, `psychologist_validator`, `source_url`, `status`, `created_at`, `updated_at`, `rejection_reason`, `reference`, `author_id`, `validated_by`, `validated_at`) VALUES
('0184f69e-eae7-40e2-a470-f401a2822e60', 'Mengatasi Insomnia karena Stres', 'mengatasi-insomnia-karena-stres', 'Insomnia akibat stres bisa diatasi dengan rutinitas tidur teratur, menghindari gadget sebelum tidur, dan teknik relaksasi.', 'Tips tidur lebih baik saat mengalami tekanan.', 'Admin CPI', 'Sistem Admin', '', 'published', '2026-02-19 19:30:36', '2026-02-27 00:51:55', NULL, '', NULL, '4b56e0e4-5b79-4035-84e5-72f45866a8d2', '2026-02-27 07:51:42'),
('02acae8a-da7a-4dce-a000-b779a3bae807', 'Mengenal Stres dan Cara Mengelolanya', 'mengenal-stres-dan-cara-mengelolanya', 'Stres adalah respons tubuh terhadap tekanan. Gejala meliputi sakit kepala, mudah marah, dan gangguan tidur. Kelola stres dengan manajemen waktu, istirahat cukup, relaksasi, dan berbicara dengan orang terpercaya.', 'Panduan memahami stres dan strategi mengatasinya.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('19329420-b2b7-445f-94da-0ef6583b0f84', 'Apa Itu Anxiety dan Cara Mengatasinya', 'apa-itu-anxiety-dan-cara-mengatasinya', 'Anxiety adalah respons alami tubuh terhadap stres. Gejala meliputi jantung berdebar, sulit tidur, gelisah, dan sulit fokus. Cara mengelola anxiety antara lain latihan pernapasan, olahraga rutin, membatasi kafein, menjaga pola tidur, dan konsultasi dengan psikolog bila menetap lebih dari dua minggu.', 'Penjelasan tentang anxiety, gejala, dan cara mengelolanya.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('52b0dc93-36d5-42bc-8a67-9f6bb3b742b0', 'Overthinking dan Cara Menghentikannya', 'overthinking-dan-cara-menghentikannya', 'Overthinking adalah kebiasaan memikirkan sesuatu secara berlebihan hingga menimbulkan kecemasan. Teknik grounding dan mindfulness dapat membantu mengurangi overthinking.', 'Strategi mengatasi kebiasaan berpikir berlebihan.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('5838c58b-4e83-40ee-8fc7-56f6b678128b', 'Pentingnya Self-Love dalam Kesehatan Mental', 'pentingnya-self-love-dalam-kesehatan-mental', 'Self-love berarti menerima dan menghargai diri sendiri. Ini membantu meningkatkan kepercayaan diri dan mengurangi risiko gangguan mental.', 'Self-love membantu menjaga keseimbangan emosional.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('7df41cfc-b622-42cd-87d1-3061cde6f9f0', 'Cara Meningkatkan Kepercayaan Diri', 'cara-meningkatkan-kepercayaan-diri', 'Kepercayaan diri dapat dibangun melalui afirmasi positif, mengenali kelebihan diri, dan menghadapi ketakutan secara bertahap.', 'Langkah praktis membangun rasa percaya diri.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('a686ed8e-3b44-49d1-831a-e27e7483871e', 'Perbedaan Stres dan Depresi', 'perbedaan-stres-dan-depresi', 'Stres biasanya bersifat sementara dan dipicu situasi tertentu. Depresi berlangsung lebih lama dan memengaruhi fungsi sehari-hari.', 'Memahami perbedaan dua kondisi umum ini.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('ccd59a53-3d39-4b9d-86a0-b77c9f057255', 'Pentingnya Konsultasi dengan Psikolog', 'pentingnya-konsultasi-dengan-psikolog', 'Konsultasi membantu memahami kondisi emosional secara objektif dan mendapatkan strategi penanganan yang tepat.', 'Manfaat berkonsultasi dengan profesional.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('cfcdcd6b-ff42-478c-9be5-09ae6bb738b4', 'Tanda-Tanda Depresi yang Perlu Diwaspadai', 'tanda-tanda-depresi-yang-perlu-diwaspadai', 'Depresi ditandai perasaan sedih berkepanjangan, kehilangan minat, perubahan pola tidur dan makan. Jika berlangsung lebih dari dua minggu, disarankan mencari bantuan profesional.', 'Gejala depresi dan kapan harus mencari bantuan.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL),
('f5525a35-e4c4-4c13-93db-542f51e9d40a', 'Burnout pada Pekerja dan Mahasiswa', 'burnout-pada-pekerja-dan-mahasiswa', 'Burnout adalah kondisi kelelahan fisik dan emosional akibat stres kronis. Gejala meliputi kehilangan motivasi, mudah lelah, dan sinis terhadap pekerjaan. Pencegahan meliputi istirahat cukup dan batasan kerja yang sehat.', 'Memahami kelelahan emosional akibat tekanan berlebihan.', 'Admin CPI', 'Sistem Admin', NULL, 'published', '2026-02-19 19:30:36', '2026-02-19 19:30:36', NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) DEFAULT NULL,
  `service_id` varchar(36) NOT NULL,
  `psychologist_id` varchar(36) NOT NULL,
  `booking_date` varchar(36) DEFAULT NULL,
  `booking_time` varchar(36) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `schedule_id` varchar(36) DEFAULT NULL,
  `total_price` float DEFAULT NULL,
  `dp_amount` float DEFAULT NULL,
  `remaining_amount` float DEFAULT NULL,
  `cancellation_reason` text,
  `dp_deadline` datetime DEFAULT NULL,
  `payment_deadline` datetime DEFAULT NULL,
  `cancelled_at` datetime DEFAULT NULL,
  `completed_at` datetime DEFAULT NULL,
  `clinical_notes_public` text,
  `clinical_notes_private` text,
  `midtrans_token` varchar(255) DEFAULT NULL,
  `midtrans_order_id` varchar(100) DEFAULT NULL,
  `start_time` time DEFAULT NULL,
  `end_time` time DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `user_id`, `service_id`, `psychologist_id`, `booking_date`, `booking_time`, `status`, `created_at`, `schedule_id`, `total_price`, `dp_amount`, `remaining_amount`, `cancellation_reason`, `dp_deadline`, `payment_deadline`, `cancelled_at`, `completed_at`, `clinical_notes_public`, `clinical_notes_private`, `midtrans_token`, `midtrans_order_id`, `start_time`, `end_time`) VALUES
('26e0807b-8e29-46ca-88d1-d3caf6f1df89', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', '003bb45f-fbb3-4c56-a0c6-3b5e213ee365', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', '2026-03-07', NULL, 'finished', '2026-03-07 20:11:21', '2436c602-599a-46ba-a46e-6dec2055c5cb', 800000, 400000, 400000, NULL, '2026-03-09 03:11:21', '2026-03-11 03:11:21', NULL, '2026-03-07 21:36:28', NULL, NULL, '72e35442-2e71-4017-8e3e-8fc162af06f0', 'INV-1772914281-26e0', '13:00:00', '14:30:00'),
('7c5e365b-444b-4a30-b8fd-ae49d9453797', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', '40af753a-8a44-4c89-9fb8-66151178105f', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', '2026-03-08', NULL, 'finished', '2026-03-07 21:39:07', '0d51ef0c-228b-4d8f-acf8-9a0b75d861e4', 600000, 300000, 300000, NULL, '2026-03-09 04:39:07', '2026-03-11 04:39:07', NULL, '2026-03-07 21:39:58', NULL, NULL, '9a3735bf-4730-4eff-b173-e4ba988afec4', 'INV-1772919546-7c5e', '13:00:00', '14:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `break_times`
--

CREATE TABLE `break_times` (
  `id` varchar(36) NOT NULL,
  `availability_id` varchar(36) NOT NULL,
  `break_start` time NOT NULL,
  `break_end` time NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `break_times`
--

INSERT INTO `break_times` (`id`, `availability_id`, `break_start`, `break_end`) VALUES
('1c4b4f08-a9b7-4483-aeab-06b048a2e426', '0d51ef0c-228b-4d8f-acf8-9a0b75d861e4', '12:00:00', '13:00:00'),
('2b1e03e0-8169-4163-830f-d9c453d12b20', 'b29d3745-690a-449c-bfc0-96d226717f77', '12:00:00', '13:00:00'),
('3f4eed46-1341-4b2b-95b2-f15887322f38', '2436c602-599a-46ba-a46e-6dec2055c5cb', '12:00:00', '13:00:00'),
('63229d32-755a-4d13-b998-9e7430f10d4f', '1604d381-e9ea-4481-953d-9c68dfe5a870', '12:00:00', '13:00:00'),
('c11960ba-cfe6-46a9-b8e7-b3b57a3ab919', 'eb5be159-3788-499d-ab19-108c4adc4677', '11:30:00', '13:30:00'),
('ce180c08-4f13-4f93-9f0b-660741a8c4f1', 'a9aa8da5-150f-41f3-982c-213ce3b61460', '12:00:00', '13:00:00'),
('f70f5b53-1db0-4134-9bd3-b2df01292899', 'babe5f64-6930-4e85-845c-89ba8ad691e3', '12:00:00', '13:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `clinical_notes`
--

CREATE TABLE `clinical_notes` (
  `id` varchar(36) NOT NULL,
  `booking_id` varchar(36) NOT NULL,
  `psychologist_id` varchar(36) NOT NULL,
  `user_id` varchar(36) NOT NULL,
  `internal_note` text,
  `session_summary` text,
  `follow_up_plan` text,
  `status` varchar(50) NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `clinical_notes`
--

INSERT INTO `clinical_notes` (`id`, `booking_id`, `psychologist_id`, `user_id`, `internal_note`, `session_summary`, `follow_up_plan`, `status`, `created_at`, `updated_at`) VALUES
('4f616e7c-a2c1-4d9d-ac6c-cab04c8d2e5f', '26e0807b-8e29-46ca-88d1-d3caf6f1df89', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', '', 'ji', 'hi', 'completed', '2026-03-07 21:36:28', '2026-03-07 21:36:28'),
('931f8888-562b-4a1f-8b06-2b37cab6cd57', '7c5e365b-444b-4a30-b8fd-ae49d9453797', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', '', 'ok', 'ok', 'completed', '2026-03-07 21:39:58', '2026-03-07 21:39:58');

-- --------------------------------------------------------

--
-- Table structure for table `emotion_logs`
--

CREATE TABLE `emotion_logs` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) DEFAULT NULL,
  `message_id` varchar(36) DEFAULT NULL,
  `emotion_score` float NOT NULL,
  `emotion_level` int NOT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `emotion_logs`
--

INSERT INTO `emotion_logs` (`id`, `user_id`, `message_id`, `emotion_score`, `emotion_level`, `created_at`) VALUES
('17da6d63-4236-40e2-aca6-c665db8eeccf', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:01:42'),
('2bb2d895-a33d-4887-b7b5-81ea006ffbb3', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:42:31'),
('56697fdd-2e23-4669-8ffc-2d771d3015be', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:43:40'),
('77e12607-bb9a-407e-9adc-5c728ac5c802', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:03:51'),
('7986555c-2562-49a6-8ca3-49b09a07f86a', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:44:46'),
('9081a6f0-aaba-4175-b1c3-fcbbc499d07f', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:01:50'),
('917d19af-699d-4063-b403-db779bfe426d', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 2, 2, '2026-03-07 22:05:18'),
('c18668ff-380f-40c2-831a-2f17408ff31f', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:17:52'),
('f04013e8-034b-4362-8111-c573cab07788', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:42:44');

-- --------------------------------------------------------

--
-- Table structure for table `faqs`
--

CREATE TABLE `faqs` (
  `id` int NOT NULL,
  `question` varchar(255) NOT NULL,
  `answer` text NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `faqs`
--

INSERT INTO `faqs` (`id`, `question`, `answer`, `category`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Bagaimana cara booking konsultasi?', 'Login ke akun Anda, pilih menu Jadwal, pilih waktu yang tersedia, lalu lakukan konfirmasi pembayaran.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(2, 'Berapa biaya konsultasi?', 'Biaya tergantung jenis layanan dan durasi sesi. Silakan cek pada menu Jadwal.', 'pembayaran', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(3, 'Apakah tersedia layanan online?', 'Ya, tersedia layanan online melalui video call.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(4, 'Apakah tersedia layanan offline?', 'Ya, layanan offline tersedia sesuai jadwal yang tertera.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(5, 'Bagaimana cara membatalkan jadwal?', 'Pembatalan dapat dilakukan maksimal 24 jam sebelum jadwal melalui menu Jadwal.', 'kebijakan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(6, 'Apakah pembayaran bisa transfer bank?', 'Ya, pembayaran dapat dilakukan melalui transfer bank yang tersedia.', 'pembayaran', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(7, 'Apakah data saya aman?', 'Semua data bersifat rahasia dan dilindungi sesuai kebijakan privasi.', 'keamanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(8, 'Berapa lama durasi konsultasi?', 'Durasi standar konsultasi adalah 60 menit.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(9, 'Apakah bisa ganti jadwal?', 'Perubahan jadwal dapat dilakukan maksimal 24 jam sebelumnya.', 'kebijakan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(10, 'Bagaimana jika terlambat hadir?', 'Jika terlambat lebih dari 15 menit, sesi tetap dihitung sesuai waktu booking.', 'kebijakan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(11, 'Apakah bisa memilih psikolog?', 'Ya, Anda dapat memilih psikolog sesuai preferensi dan jadwal.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(12, 'Apakah tersedia konsultasi untuk anak?', 'Ya, tersedia layanan psikologi anak.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(13, 'Apakah bisa konsultasi tanpa akun?', 'Tidak, Anda harus memiliki akun untuk booking.', 'akun', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(14, 'Bagaimana cara daftar akun?', 'Klik tombol daftar dan isi data yang diperlukan.', 'akun', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(15, 'Apakah bisa refund?', 'Refund mengikuti kebijakan yang berlaku dan diproses maksimal 7 hari kerja.', 'kebijakan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(16, 'Bagaimana cara melihat riwayat konsultasi?', 'Masuk ke menu Profil lalu pilih Riwayat Konsultasi.', 'akun', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(17, 'Apakah ada paket konsultasi?', 'Ya, tersedia beberapa paket sesi dengan harga khusus.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(18, 'Apakah konsultasi bersifat rahasia?', 'Ya, semua sesi konsultasi dijamin kerahasiaannya.', 'keamanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(19, 'Bagaimana cara menghubungi admin?', 'Anda dapat menghubungi admin melalui menu Kontak atau WhatsApp resmi.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54'),
(20, 'Apa itu layanan screening?', 'Screening adalah tes awal untuk mengetahui kondisi psikologis secara umum.', 'layanan', 1, '2026-02-19 22:32:54', '2026-02-19 22:32:54');

-- --------------------------------------------------------

--
-- Table structure for table `knowledge_base`
--

CREATE TABLE `knowledge_base` (
  `id` varchar(36) NOT NULL,
  `question_keywords` varchar(500) NOT NULL,
  `answer_content` text NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `status` enum('draft','pending','published','rejected','validated') NOT NULL DEFAULT 'draft',
  `high_risk` tinyint(1) DEFAULT NULL,
  `created_by` varchar(36) NOT NULL,
  `validated_by` varchar(36) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `knowledge_base`
--

INSERT INTO `knowledge_base` (`id`, `question_keywords`, `answer_content`, `category`, `status`, `high_risk`, `created_by`, `validated_by`, `created_at`) VALUES
('101b3b97-608b-4a37-920f-e309cbd7e813', 'Apakah tersedia layanan offline?', 'Ya, layanan offline tersedia sesuai jadwal yang tertera.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', '2026-02-19 19:30:37'),
('1b275e74-6915-4acc-82e3-28dc7cb3e187', 'Apakah tersedia konsultasi untuk anak?', 'Ya, tersedia layanan psikologi anak.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('24397f34-91b6-4140-8a39-62145ac25f87', 'Apakah bisa refund?', 'Refund mengikuti kebijakan yang berlaku dan diproses maksimal 7 hari kerja.', 'kebijakan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('24dcbc57-47a6-4fd6-a52c-81f51f993cec', 'Bagaimana cara membatalkan jadwal?', 'Pembatalan dapat dilakukan maksimal 24 jam sebelum jadwal melalui menu Jadwal.', 'kebijakan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('2d8f95d0-3fd0-40a0-bb37-c410c824c1d3', 'Berapa biaya konsultasi?', 'Biaya tergantung jenis layanan dan durasi sesi. Silakan cek pada menu Jadwal.', 'pembayaran', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('2ec03e1f-d7ad-4a93-964e-f204c870f2a8', 'Apakah bisa konsultasi tanpa akun?', 'Tidak, Anda harus memiliki akun untuk booking.', 'akun', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('30067a55-f7fc-4537-bb01-2f0d8382720d', 'hi', 'hi\n', NULL, 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-03-07 22:08:05'),
('4175836c-d64c-4aae-adcf-55a779993402', 'Apakah bisa memilih psikolog?', 'Ya, Anda dapat memilih psikolog sesuai preferensi dan jadwal.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('465a8b44-64b8-49b9-b922-0ad2f6ab0da0', 'Bagaimana jika terlambat hadir?', 'Jika terlambat lebih dari 15 menit, sesi tetap dihitung sesuai waktu booking.', 'kebijakan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('57a21d84-5df2-42a0-87ac-09ed6e3884d5', 'Apa itu layanan screening?', 'Screening adalah tes awal untuk mengetahui kondisi psikologis secara umum.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('82df37dc-8e84-40b3-a91f-75547a3ed15e', 'Bagaimana cara daftar akun?', 'Klik tombol daftar dan isi data yang diperlukan.', 'akun', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('93a1de4a-ace9-4e7b-a74b-48fb0dbfeb34', 'Apakah pembayaran bisa transfer bank?', 'Ya, pembayaran dapat dilakukan melalui transfer bank yang tersedia.', 'pembayaran', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('94719574-7955-40b1-9853-7607e0d19a9e', 'Apakah data saya aman?', 'Semua data bersifat rahasia dan dilindungi sesuai kebijakan privasi.', 'keamanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('9b438ff3-ef60-413e-82f2-400b4debb195', 'Apakah konsultasi bersifat rahasia?', 'Ya, semua sesi konsultasi dijamin kerahasiaannya.', 'keamanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('b0b8abb9-1f2d-4b43-a0cb-dda282781b7b', 'Apakah ada paket konsultasi?', 'Ya, tersedia beberapa paket sesi dengan harga khusus.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('b52610ed-bf1f-4f59-bbc2-67f18ef938f7', 'Bagaimana cara melihat riwayat konsultasi?', 'Masuk ke menu Profil lalu pilih Riwayat Konsultasi.', 'akun', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('bb76c6be-0cfc-46f2-bb7e-8c8e0e395624', 'Apakah bisa ganti jadwal?', 'Perubahan jadwal dapat dilakukan maksimal 24 jam sebelumnya.', 'kebijakan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('c55ab199-1d77-4806-bc59-d84aeaf54d50', 'Berapa lama durasi konsultasi?', 'Durasi standar konsultasi adalah 60 menit.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('d2da4711-e8e0-47c4-82bb-1984ea4c402b', 'Apakah tersedia layanan online?', 'Ya, tersedia layanan online melalui video call.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('d92507b5-34fd-4154-99f3-d4eb9e40a66c', 'Bagaimana cara menghubungi admin?', 'Anda dapat menghubungi admin melalui menu Kontak atau WhatsApp resmi.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37'),
('e14af2a0-a87a-494e-9af8-c6b179e21a88', 'Bagaimana cara booking konsultasi?', 'Login ke akun Anda, pilih menu Jadwal, pilih waktu yang tersedia, lalu lakukan konfirmasi pembayaran.', 'layanan', 'published', 0, 'b44d29a3-9d21-4912-a0a3-191f31f1cb41', NULL, '2026-02-19 19:30:37');

-- --------------------------------------------------------

--
-- Table structure for table `landing_sections`
--

CREATE TABLE `landing_sections` (
  `id` varchar(36) NOT NULL,
  `section_name` varchar(50) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` text,
  `content` text,
  `cta_text` varchar(50) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `landing_sections`
--

INSERT INTO `landing_sections` (`id`, `section_name`, `title`, `subtitle`, `content`, `cta_text`, `is_active`, `updated_at`) VALUES
('165a00c7-80c7-4522-9706-3acf56a4585b', 'digital', 'Fitur Digital Platform', 'Akses bantuan kesehatan mental kapan saja dan di mana saja melalui platform digital kami yang aman.', NULL, NULL, 1, '2026-02-23 00:40:56'),
('44e109b3-77b6-4c3f-9d66-36f0640d0767', 'biro', 'Layanan Biro Psikologi', 'Kami menyediakan berbagai layanan profesional untuk individu, instansi, maupun organisasi.', NULL, NULL, 1, '2026-02-19 22:27:00'),
('643281b9-682d-459f-a321-a44c0403e6b5', 'contact', 'Hubungi Kami', 'Siap melangkah menuju diri yang lebih baik? Tim kami siap membantu Anda.', NULL, NULL, 1, '2026-02-19 22:27:00'),
('7d89b934-8c9d-4dfd-aebb-cbd8b9f93bad', 'hero', 'Layanan Psikologi Profesional & Digital', 'Solusi kesehatan mental modern yang menggabungkan keahlian psikolog profesional dengan asisten AI cerdas.', NULL, 'Mulai Konsultasi', 1, '2026-02-19 22:27:00'),
('7e68dc77-1492-4dfb-875a-7def13b1f14f', 'keunggulan', 'Keunggulan Kami', 'Mengapa mempercayakan kesehatan mental Anda kepada Corporate Psikologi Indonesia?', NULL, NULL, 1, '2026-02-19 22:27:00');

-- --------------------------------------------------------

--
-- Table structure for table `landing_services`
--

CREATE TABLE `landing_services` (
  `id` varchar(36) NOT NULL,
  `title` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `category` enum('digital','biro') NOT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `order_number` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `landing_services`
--

INSERT INTO `landing_services` (`id`, `title`, `description`, `icon`, `category`, `is_active`, `order_number`) VALUES
('245b09e3-4161-4da1-95a7-805c177dd256', 'Edukasi & Sosialisasi', 'Seminar, workshop, dan kampanye kesadaran kesehatan mental untuk membangun masyarakat yang lebih sehat.', 'Megaphone', 'biro', 1, 8),
('3859a2a2-3090-410d-9809-cd1afc68f16e', 'SPESIALIS', 'Sesi Profesional', 'UserCheck', 'digital', 1, 3),
('3a5761bd-5b96-41a1-8fb1-496b675f5731', 'EVALUASI', 'Asesmen Kesehatan', 'Activity', 'digital', 1, 2),
('3d10d439-90ed-4876-842b-65fe9436fc58', 'Layanan Konseling & Coaching', 'Konsultasi tatap muka dan online dengan para ahli untuk solusi kesehatan mental yang personal dan efektif.', 'MessageCircle', 'biro', 1, 4),
('49ae8a88-0490-4ef1-a7bb-a44fd8ac1924', 'Psikotes & Assesment', 'Layanan evaluasi psikologis komprehensif untuk kebutuhan rekrutmen, pendidikan, dan pemetaan potensi diri.', 'ClipboardCheck', 'biro', 1, 6),
('5874fd58-1e6d-49db-8fd3-0e14e20b2f83', 'Training', 'Program pelatihan pengembangan diri dan profesional yang dirancang untuk meningkatkan produktivitas dan kesejahteraan.', 'GraduationCap', 'biro', 1, 5),
('ba3b79d8-2412-4bae-849b-663358a1e2b0', 'CHAT AI', 'Konsultasi Cerdas', 'MessageCircle', 'digital', 1, 1),
('fb833027-47fd-4ca0-8a6e-156404e5ca83', 'Administrasi & Manajemen', 'Pendampingan sistem manajemen SDM dan tata kelola psikologi organisasi untuk efisiensi yang maksimal.', 'Briefcase', 'biro', 1, 7);

-- --------------------------------------------------------

--
-- Table structure for table `operational_hours`
--

CREATE TABLE `operational_hours` (
  `id` varchar(36) NOT NULL,
  `day` varchar(20) NOT NULL,
  `open_time` time DEFAULT NULL,
  `close_time` time DEFAULT NULL,
  `note` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `order_number` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `operational_hours`
--

INSERT INTO `operational_hours` (`id`, `day`, `open_time`, `close_time`, `note`, `is_active`, `order_number`) VALUES
('1c70035a-d875-4223-9f51-a5838b01bae8', 'Kamis', '08:00:00', '20:00:00', '08:00 - 20:00', 1, 3),
('274fd7c5-e867-4f16-a9cc-9498a3a1c9df', 'Jumat', '08:00:00', '20:00:00', '08:00 - 20:00', 1, 4),
('2e194e78-ee2a-42f8-bc24-c637ea089720', 'Selasa', '08:00:00', '20:00:00', '08:00 - 20:00', 1, 1),
('4ec9804b-6d4f-4655-a669-a30fdf0f00d1', 'Minggu', '09:00:00', '15:00:00', '09:00 - 15:00', 1, 6),
('56306856-1e16-472a-897d-f62d1521e342', 'Senin', '08:00:00', '20:00:00', '08:00 - 20:00', 1, 0),
('8ab176ff-919d-43b5-9cea-5f6dd5b42d8f', 'Sabtu', '09:00:00', '15:00:00', '09:00 - 15:00', 1, 5),
('e631793c-ee23-4fa4-8a82-f7f147eac27f', 'Rabu', '08:00:00', '20:00:00', '08:00 - 20:00', 1, 2);

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` varchar(36) NOT NULL,
  `booking_id` varchar(36) NOT NULL,
  `schedule_id` varchar(36) NOT NULL,
  `payment_type` varchar(20) NOT NULL,
  `amount` float NOT NULL,
  `status` varchar(50) NOT NULL,
  `proof_file_path` varchar(255) DEFAULT NULL,
  `verified_by` varchar(36) DEFAULT NULL,
  `verification_notes` text,
  `created_at` datetime DEFAULT NULL,
  `verified_at` datetime DEFAULT NULL,
  `rejected_reason` text,
  `midtrans_order_id` varchar(255) DEFAULT NULL,
  `transaction_id` varchar(255) DEFAULT NULL,
  `paid_at` datetime DEFAULT NULL,
  `midtrans_transaction_id` varchar(255) DEFAULT NULL,
  `payment_method` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `booking_id`, `schedule_id`, `payment_type`, `amount`, `status`, `proof_file_path`, `verified_by`, `verification_notes`, `created_at`, `verified_at`, `rejected_reason`, `midtrans_order_id`, `transaction_id`, `paid_at`, `midtrans_transaction_id`, `payment_method`) VALUES
('3e1fc0a3-abd2-40c6-9bcb-5824af9aae17', '26e0807b-8e29-46ca-88d1-d3caf6f1df89', '2436c602-599a-46ba-a46e-6dec2055c5cb', 'dp', 400000, 'verified', NULL, NULL, NULL, '2026-03-07 20:11:42', '2026-03-08 03:11:42', NULL, NULL, NULL, NULL, 'b8fb53d8-6647-46bf-9975-177e57ea6ada', 'bank_transfer'),
('c716dc83-66a4-4304-94c4-5e02bb754ae9', '7c5e365b-444b-4a30-b8fd-ae49d9453797', '0d51ef0c-228b-4d8f-acf8-9a0b75d861e4', 'dp', 300000, 'verified', NULL, NULL, NULL, '2026-03-07 21:39:29', '2026-03-08 04:39:29', NULL, NULL, NULL, NULL, '8f655b27-0b7b-449b-8920-5809163dda8a', 'bank_transfer');

-- --------------------------------------------------------

--
-- Table structure for table `platform_settings`
--

CREATE TABLE `platform_settings` (
  `id` varchar(36) NOT NULL,
  `platform_name` varchar(255) NOT NULL,
  `contact_email` varchar(255) NOT NULL,
  `theme` varchar(50) NOT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `platform_settings`
--

INSERT INTO `platform_settings` (`id`, `platform_name`, `contact_email`, `theme`, `updated_at`) VALUES
('728e54fc-092b-48ae-b32a-22061d508b95', 'CORPORATE PSIKOLOGI INDONESIA', 'admin@corporatepsikologi.id', 'blue', '2026-02-23 01:10:07');

-- --------------------------------------------------------

--
-- Table structure for table `psychologists`
--

CREATE TABLE `psychologists` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) DEFAULT NULL,
  `name` varchar(120) NOT NULL,
  `specialization` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `psychologists`
--

INSERT INTO `psychologists` (`id`, `user_id`, `name`, `specialization`, `is_active`, `created_at`) VALUES
('b03f6f1a-43c0-4c85-a66b-713ad7ca3a9d', NULL, 'Psikolog Profesional B, M.Psi', 'Industri & Organisasi', 1, '2026-02-19 22:11:12'),
('ea2d879b-eebe-49dd-bd2d-c95ad815f49a', NULL, 'Psikolog Profesional A, M.Psi', 'Konseling Klinis & Coaching', 1, '2026-02-19 22:11:12');

-- --------------------------------------------------------

--
-- Table structure for table `psychologist_schedules`
--

CREATE TABLE `psychologist_schedules` (
  `id` varchar(36) NOT NULL,
  `psychologist_id` varchar(36) NOT NULL,
  `day_of_week` enum('Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu') NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `slot_duration` int NOT NULL,
  `is_active` tinyint(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psychologist_services`
--

CREATE TABLE `psychologist_services` (
  `psychologist_id` varchar(36) NOT NULL,
  `service_id` varchar(36) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `psychologist_services`
--

INSERT INTO `psychologist_services` (`psychologist_id`, `service_id`) VALUES
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', '003bb45f-fbb3-4c56-a0c6-3b5e213ee365'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', '40af753a-8a44-4c89-9fb8-66151178105f'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', '5018f377-0105-4ee7-89df-185f2f2ac44f'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', '9078237b-7b56-417e-bf80-585059f4bc89'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'fb65b825-5205-4173-b4b8-a97dc053995a');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `id` varchar(36) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text,
  `is_active` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `duration_minutes` int NOT NULL DEFAULT '60',
  `buffer_minutes` int NOT NULL DEFAULT '15',
  `price` float NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `name`, `description`, `is_active`, `created_at`, `duration_minutes`, `buffer_minutes`, `price`) VALUES
('003bb45f-fbb3-4c56-a0c6-3b5e213ee365', 'Psikotes & Assessment', 'Tes psikologi komprehensif dan assessment untuk seleksi, pengembangan, atau diagnostik', 1, '2026-02-20 19:36:45', 90, 15, 800000),
('40af753a-8a44-4c89-9fb8-66151178105f', 'Administrasi & Manajemen', 'Layanan administrasi dan manajemen program psikologi untuk organisasi', 1, '2026-02-20 19:36:45', 60, 15, 600000),
('5018f377-0105-4ee7-89df-185f2f2ac44f', 'Edukasi & Sosialisasi', 'Program edukasi dan sosialisasi kesehatan mental untuk komunitas dan institusi', 1, '2026-02-20 19:36:45', 90, 15, 400000),
('9078237b-7b56-417e-bf80-585059f4bc89', 'Training', 'Program pelatihan untuk individu atau organisasi dalam berbagai topik pengembangan SDM', 1, '2026-02-20 19:36:45', 120, 15, 1500000),
('fb65b825-5205-4173-b4b8-a97dc053995a', 'Layanan Konseling & Coaching', 'Sesi konseling dan coaching profesional untuk pengembangan diri dan penyelesaian masalah pribadi', 1, '2026-02-20 19:36:45', 60, 15, 5000000);

-- --------------------------------------------------------

--
-- Table structure for table `service_schedules`
--

CREATE TABLE `service_schedules` (
  `id` varchar(36) NOT NULL,
  `psychologist_id` varchar(36) NOT NULL,
  `day_of_week` enum('Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu') DEFAULT NULL,
  `specific_date` date DEFAULT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `is_active` tinyint(1) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `service_schedules`
--

INSERT INTO `service_schedules` (`id`, `psychologist_id`, `day_of_week`, `specific_date`, `start_time`, `end_time`, `is_active`, `created_at`) VALUES
('0d51ef0c-228b-4d8f-acf8-9a0b75d861e4', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Minggu', NULL, '09:00:00', '15:00:00', 1, '2026-02-25 00:36:10'),
('1604d381-e9ea-4481-953d-9c68dfe5a870', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Selasa', NULL, '08:00:00', '20:00:00', 1, '2026-02-25 00:35:38'),
('2436c602-599a-46ba-a46e-6dec2055c5cb', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Sabtu', NULL, '09:00:00', '15:00:00', 1, '2026-02-25 00:35:56'),
('a9aa8da5-150f-41f3-982c-213ce3b61460', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Rabu', NULL, '08:00:00', '20:00:00', 1, '2026-02-25 00:10:26'),
('b29d3745-690a-449c-bfc0-96d226717f77', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Kamis', NULL, '08:00:00', '20:00:00', 1, '2026-02-25 00:12:39'),
('babe5f64-6930-4e85-845c-89ba8ad691e3', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Senin', NULL, '08:00:00', '20:00:00', 1, '2026-03-07 20:14:51'),
('eb5be159-3788-499d-ab19-108c4adc4677', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Jumat', NULL, '08:00:00', '20:00:00', 1, '2026-02-25 00:35:46');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(36) NOT NULL,
  `username` varchar(80) NOT NULL,
  `full_name` varchar(120) DEFAULT NULL,
  `email` varchar(120) DEFAULT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `password_hash` varchar(128) DEFAULT NULL,
  `google_id` varchar(128) DEFAULT NULL,
  `role` enum('admin','psikolog','user') NOT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT NULL,
  `conversation_state` varchar(50) DEFAULT 'normal_chat',
  `specialization` varchar(255) DEFAULT NULL,
  `bio` text,
  `is_active` tinyint(1) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `full_name`, `email`, `phone_number`, `password_hash`, `google_id`, `role`, `profile_picture`, `created_at`, `conversation_state`, `specialization`, `bio`, `is_active`) VALUES
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'psikolog123', 'Jovanka Sabila Pertiwi', 'psikolog@cpi.com', '+6281274791842', '$2b$12$DIba3HXYie8Vk6mh3wl6neb5O1aucqml9gQGdV/IBxkc.G6M8JSUe', NULL, 'psikolog', NULL, '2026-02-19 19:30:35', 'normal_chat', 'Psikologi Klinis dan Asesmen Psikologis', 'Jovanka Sabila Pertiwi adalah seorang psikolog profesional yang berpengalaman dalam bidang kajian psikologi dan pengembangan individu. Ia memiliki komitmen tinggi dalam membantu klien memahami potensi diri, mengelola emosi, serta meningkatkan kualitas hidup melalui pendekatan yang empatik dan berbasis ilmiah. Selain aktif dalam layanan konseling dan asesmen psikologis, ia juga terlibat dalam kegiatan edukasi dan sosialisasi kesehatan mental kepada masyarakat. Dengan pendekatan yang komunikatif dan solutif, Jovanka berupaya memberikan layanan terbaik bagi setiap individu yang ditanganinya.', 1),
('9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', 'anugrahhputraa', 'Anugrah Putra AF', 'anugrahputraaf@gmail.com', '', NULL, '106627917265639327480', 'user', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16_WhatsApp_Image_2026-03-02_at_10.11.48.jpg', '2026-03-07 20:11:09', 'normal_chat', NULL, NULL, 1),
('b44d29a3-9d21-4912-a0a3-191f31f1cb41', 'admin123', 'System Admin', 'admin@cpi.com', NULL, '$2b$12$Pjcxsj0c48W8VqfEDz1vqOzNw7R0sJCS3DXeitBZ.BJkUNze5eJjm', NULL, 'admin', NULL, '2026-02-19 19:30:35', 'normal_chat', NULL, NULL, 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `advantages`
--
ALTER TABLE `advantages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `alembic_version`
--
ALTER TABLE `alembic_version`
  ADD PRIMARY KEY (`version_num`);

--
-- Indexes for table `articles`
--
ALTER TABLE `articles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `midtrans_order_id` (`midtrans_order_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `service_id` (`service_id`),
  ADD KEY `fk_bookings_psychologist` (`psychologist_id`);

--
-- Indexes for table `break_times`
--
ALTER TABLE `break_times`
  ADD PRIMARY KEY (`id`),
  ADD KEY `availability_id` (`availability_id`);

--
-- Indexes for table `clinical_notes`
--
ALTER TABLE `clinical_notes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `booking_id` (`booking_id`),
  ADD KEY `psychologist_id` (`psychologist_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `emotion_logs`
--
ALTER TABLE `emotion_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `faqs`
--
ALTER TABLE `faqs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `knowledge_base`
--
ALTER TABLE `knowledge_base`
  ADD PRIMARY KEY (`id`),
  ADD KEY `created_by` (`created_by`),
  ADD KEY `validated_by` (`validated_by`),
  ADD KEY `ix_knowledge_base_question_keywords` (`question_keywords`);

--
-- Indexes for table `landing_sections`
--
ALTER TABLE `landing_sections`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `section_name` (`section_name`);

--
-- Indexes for table `landing_services`
--
ALTER TABLE `landing_services`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `operational_hours`
--
ALTER TABLE `operational_hours`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `booking_id` (`booking_id`),
  ADD KEY `schedule_id` (`schedule_id`),
  ADD KEY `verified_by` (`verified_by`);

--
-- Indexes for table `platform_settings`
--
ALTER TABLE `platform_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psychologists`
--
ALTER TABLE `psychologists`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `psychologist_schedules`
--
ALTER TABLE `psychologist_schedules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `psychologist_id` (`psychologist_id`);

--
-- Indexes for table `psychologist_services`
--
ALTER TABLE `psychologist_services`
  ADD PRIMARY KEY (`psychologist_id`,`service_id`),
  ADD KEY `service_id` (`service_id`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `service_schedules`
--
ALTER TABLE `service_schedules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `psychologist_id` (`psychologist_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `google_id` (`google_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `faqs`
--
ALTER TABLE `faqs`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`),
  ADD CONSTRAINT `fk_bookings_psychologist` FOREIGN KEY (`psychologist_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `break_times`
--
ALTER TABLE `break_times`
  ADD CONSTRAINT `break_times_ibfk_1` FOREIGN KEY (`availability_id`) REFERENCES `service_schedules` (`id`);

--
-- Constraints for table `clinical_notes`
--
ALTER TABLE `clinical_notes`
  ADD CONSTRAINT `clinical_notes_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`),
  ADD CONSTRAINT `clinical_notes_ibfk_2` FOREIGN KEY (`psychologist_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `clinical_notes_ibfk_3` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `emotion_logs`
--
ALTER TABLE `emotion_logs`
  ADD CONSTRAINT `emotion_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `knowledge_base`
--
ALTER TABLE `knowledge_base`
  ADD CONSTRAINT `knowledge_base_ibfk_1` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `knowledge_base_ibfk_2` FOREIGN KEY (`validated_by`) REFERENCES `users` (`id`);

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`),
  ADD CONSTRAINT `payments_ibfk_2` FOREIGN KEY (`schedule_id`) REFERENCES `service_schedules` (`id`),
  ADD CONSTRAINT `payments_ibfk_3` FOREIGN KEY (`verified_by`) REFERENCES `users` (`id`);

--
-- Constraints for table `psychologists`
--
ALTER TABLE `psychologists`
  ADD CONSTRAINT `psychologists_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `psychologist_schedules`
--
ALTER TABLE `psychologist_schedules`
  ADD CONSTRAINT `psychologist_schedules_ibfk_1` FOREIGN KEY (`psychologist_id`) REFERENCES `psychologists` (`id`);

--
-- Constraints for table `psychologist_services`
--
ALTER TABLE `psychologist_services`
  ADD CONSTRAINT `psychologist_services_ibfk_1` FOREIGN KEY (`psychologist_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `psychologist_services_ibfk_2` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`);

--
-- Constraints for table `service_schedules`
--
ALTER TABLE `service_schedules`
  ADD CONSTRAINT `service_schedules_ibfk_1` FOREIGN KEY (`psychologist_id`) REFERENCES `users` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

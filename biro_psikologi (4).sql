-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Apr 18, 2026 at 05:24 AM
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
-- Table structure for table `chat_messages`
--

CREATE TABLE `chat_messages` (
  `id` varchar(36) NOT NULL,
  `user_id` varchar(36) DEFAULT NULL,
  `message` text NOT NULL,
  `response` text,
  `sender` varchar(20) DEFAULT NULL,
  `emotion_level` int DEFAULT NULL,
  `created_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `chat_messages`
--

INSERT INTO `chat_messages` (`id`, `user_id`, `message`, `response`, `sender`, `emotion_level`, `created_at`) VALUES
('018cc69b-136f-4e41-832d-542a7ca8b981', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Aku dengerin kamu, boleh ceritain lebih lanjut apa yang lagi kamu pikirin?', 'user', 0, '2026-04-17 15:06:08'),
('01bafb40-25b0-4427-9767-581b210ed69a', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku overthinking', 'Kamu merasa terus-menerus berpikir tentang hal-hal yang sama dan tidak bisa melepaskan diri dari perasaan itu. Saya ingin kamu tahu bahwa perasaan itu bisa sangat menyiksa dan membuat kamu merasa lelah. Saya ingin kamu mencoba melakukan aktivitas ringan seperti menulis di jurnal atau melakukan kegiatan kreatif untuk membantu kamu mengalihkan pikiran dan melepaskan diri dari perasaan overthinking.', 'user', 3, '2026-04-11 19:43:01'),
('01c390fc-5df5-490d-8e9d-f65e9613758a', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku capek banget', 'Lagi merasa lelah banget, ya... Keliatannya kamu butuh istirahat yang cukup dan mungkin perlu evaluasi lagi tentang beban kerja atau aktivitas sehari-hari biar nggak terlalu berat.', 'user', 1, '2026-04-11 18:25:34'),
('05030481-3462-40fc-9d0d-9ac870041358', '28176c9f-4762-4846-a555-040b7b75a45c', 'saya kayak butuh layanan psikotes', 'Kamu merasa butuh layanan psikotes, ya? Psikotes bisa membantu kamu memahami diri sendiri lebih baik, termasuk kelebihan, kekurangan, dan potensi yang kamu miliki. Di database kami, ada layanan Psikotes & Assessment yang bisa membantu kamu dengan tes psikologi komprehensif dan assessment. Harganya sekitar Rp800,000. Apakah kamu ingin tahu lebih lanjut tentang apa yang akan kamu dapatkan dari layanan ini, atau kamu sudah siap untuk menjadwalkan sesi psikotes?', 'user', 0, '2026-04-11 17:05:59'),
('05c6b5f2-42e9-4fe3-874b-d72cbc848590', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Halo! Senang kamu menyapa. Bagaimana hari kamu hari ini?', 'user', 3, '2026-04-11 17:29:42'),
('0607def8-2a60-44c5-8b5f-e2dbc6bfe120', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo aku astri', 'Halo Astri! Senang kamu menyapa. Apa yang membuat kamu datang kesini hari ini? Apakah ada sesuatu yang ingin kamu bahas atau bagikan? Aku di sini untuk mendengarkan dan membantu jika bisa.', 'user', 3, '2026-04-11 17:30:03'),
('065a0720-0541-4fce-84d8-36d94a85e838', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'mau menyerah', 'Kamu merasa putus asa, tapi itu tidak berarti kamu tidak memiliki pilihan. Saya ingin kamu tahu bahwa kamu sangat berharga dan memiliki kekuatan dalam diri kamu. Mungkin kamu perlu mencari seseorang yang dapat mendengarkan dan membantu kamu, seperti psikolog profesional. Mereka dapat membantu kamu menemukan cara untuk melanjutkan dan menghadapi tantangan. Saya akan memberikan kamu nomor telepon psikolog yang dapat membantu kamu.', 'user', 3, '2026-04-11 19:25:12'),
('07366a2b-8bf8-4f29-8cf1-5c0bbde6cb46', '28176c9f-4762-4846-a555-040b7b75a45c', 'tapi ya masih oke sih', 'Kedengarannya kamu masih bisa menerima diri sendiri, itu sudah cukup bagus ya... Kadang kita semua perlu sedikit bantuan untuk menemukan keseimbangan dalam hidup.', 'user', 0, '2026-04-17 15:07:41'),
('07eb562b-1cb3-47f0-bd86-552a33cf1eb5', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu ovverthinking', 'Aku dengerin kamu. Secara umum, hal itu berkaitan dengan kesehatan mental yang perlu kita perhatikan bersama. Kamu boleh baca artikel-artikel di aplikasi ini untuk info lebih lengkap ya.', 'user', 0, '2026-04-17 16:11:19'),
('0801236b-d471-42f2-ab03-fdd9b72dedf4', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku akhir akhir ini sering overthinking', 'Overthinking bisa membingungkan, kamu pernah mencoba untuk menghentikannya dengan melakukan sesuatu yang kamu sukai?', 'user', 1, '2026-04-17 15:19:34'),
('09415aa2-bd4f-4951-80cb-52991eecc899', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku sendirian', 'Kamu merasa sendirian. Saya ingin kamu tahu bahwa perasaan itu sangat sulit dan menyakitkan. Tapi, kamu tidak sendirian dalam perasaan itu. Banyak orang pernah merasakan kehilangan dan kesepian. Saya ingin kamu tahu bahwa kamu masih memiliki orang-orang yang peduli denganmu, meskipun mereka mungkin tidak selalu ada di sampingmu. Mungkin kamu perlu mencari cara untuk menghubungi mereka, atau mencari tempat-tempat yang dapat membuatmu merasa lebih dekat dengan orang lain, seperti komunitas atau grup support. Saya mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan cara untuk mengelola perasaanmu dan meningkatkan koneksi dengan orang-orang yang peduli denganmu.', 'user', 0, '2026-04-11 19:42:23'),
('0b277f98-d247-4c2b-88f8-600cb25572b1', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'halo ', 'Kamu sudah bilang halo sebelumnya, dan kita juga sudah mulai ngobrol tentang overthinking yang kamu alami. Apa ada yang berubah atau apa ada hal spesifik yang ingin kamu bicarakan tentang overthinking itu?', 'user', 0, '2026-04-11 16:52:02'),
('0c6a1440-3795-48c0-9d2e-f6fb94e1cc7f', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku bingung hari ini', 'Kamu sedang merasa bingung dan tidak tahu apa yang harus dilakukan. Saya ingin kamu tahu bahwa kamu tidak sendirian dan banyak orang pernah mengalami hal yang sama. Mungkin kamu bisa mencoba mencatat semua kekhawatiran dan perasaan kamu, sehingga kamu bisa melihatnya dengan jelas dan menemukan solusi yang tepat. Saya akan mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan arah dan mengatasi kebingungan ini.', 'user', 3, '2026-04-11 19:40:49'),
('0c837d78-9bac-48d1-be34-7036438f711e', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku merasa sangat tertekan dan tidak bisa berhenti menangis', 'Pasti berat ya harus menghadapi tekanan itu sendirian. Merasa tertekan dan tidak bisa berhenti menangis itu sudah cukup berat, jangan ragu untuk membiarkan diri mu merasakan emosi itu. Namun, jika kamu merasa sudah tidak bisa menghadapinya sendiri, mungkin akan sangat melegakan jika kamu bisa berbagi beban ini dengan psikolog profesional agar kamu tidak sendirian menghadapinya. Apakah kamu merasa ada sesuatu yang spesifik yang membuatmu merasa tertekan seperti ini?', 'user', 0, '2026-04-11 16:56:25'),
('0cce16ee-63d3-400f-8bab-398344cfdcc8', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'halo', 'Halo! Saya di sini untuk mendengarkan dan membantu kamu. Kamu sedang butuh bantuan atau hanya ingin berbicara tentang apa yang terjadi? Saya di sini untuk kamu.', 'user', 3, '2026-04-11 17:28:17'),
('0cd0ec4e-cbb4-411f-9c25-48f60d20fdbc', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku sudah tidak kuat', 'Ini emang berat banget buat kamu, tapi kamu nggak sendirian kok. Kayaknya bakal ngebantu banget kalau kamu ngobrol sama profesional biar lebih lega.', 'user', 3, '2026-04-11 18:25:47'),
('0d70861b-2d31-433a-9094-0902e1d7cf00', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku ngerasa gak kuat lagi', 'Astri, kamu merasa tidak kuat lagi, ya? Itu bisa membuat kamu merasa sangat berat dan sendirian. Tapi, aku ingin kamu tahu bahwa kamu tidak sendirian. Banyak orang yang pernah merasa seperti itu, dan mereka berhasil melewati fase sulit itu. \n\nMungkin, kita bisa mencoba untuk memahami apa yang membuat kamu merasa tidak kuat. Apakah itu karena stres, kecemasan, atau sesuatu yang lain? Atau, apakah kamu merasa bahwa kamu telah kehilangan arah dan tujuan? \n\nKamu tahu, self-love itu sangat penting dalam kesehatan mental. Menerima dan menghargai diri sendiri bisa membantu meningkatkan kepercayaan diri dan mengurangi risiko gangguan mental. \n\nJika kamu merasa nyaman, kita bisa mencoba untuk melakukan afirmasi positif bersama, atau membahas tentang kelebihan diri kamu yang bisa membantu meningkatkan kepercayaan diri. Atau, jika kamu butuh bantuan lebih lanjut, kita bisa membahas tentang layanan konseling yang bisa membantu kamu melewati fase sulit ini. Apa yang kamu pikir, Astri?', 'user', 0, '2026-04-11 17:46:17'),
('0e41ebaa-6f4b-4274-aaa7-46544e0868e2', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'saya kayak butuh layanan psikotes', 'Kamu merasa butuh layanan psikotes ya? Saya paham bahwa kamu sedang mencari bantuan untuk mengatasi perasaan stres dan kelelahanmu. Psikotes bisa menjadi salah satu pilihan yang tepat untuk kamu, karena dapat membantu kamu memahami kondisi emosionalmu secara objektif dan mendapatkan strategi penanganan yang tepat.\n\nSaya ingin sarankan kamu untuk mencari psikolog yang memiliki spesialisasi dalam mengatasi stres dan kelelahan, atau yang memiliki pengalaman dalam membantu orang yang mengalami perasaan seperti kamu. Mereka dapat membantu kamu mengidentifikasi penyebab stres dan kelelahanmu, serta memberikan kamu strategi dan teknik untuk mengatasi gejala-gejala tersebut.\n\nSelain itu, kamu juga bisa mencoba beberapa teknik relaksasi seperti latihan pernapasan, olahraga rutin, dan membatasi kafein untuk membantu mengurangi stres dan kelelahanmu. Namun, jika kamu merasa bahwa gejala-gejala tersebut masih berlanjut, maka konsultasi dengan psikolog bisa menjadi pilihan yang tepat untuk kamu.\n\nApakah kamu ingin saya membantu kamu menemukan psikolog yang tepat untuk kamu, atau kamu memiliki pertanyaan lain tentang psikotes dan cara mengatasi stres dan kelelahanmu?', 'user', 0, '2026-04-11 16:59:35'),
('14ff1ae1-e188-455d-abef-3d6f8617491b', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak gak tau harus gimana', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 0, '2026-04-11 18:33:45'),
('1516808c-1cc4-420f-b31a-ca49df6aaa64', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku capek banget', 'Kedengarannya kamu lagi merasa lelah banget, ya...', 'user', 1, '2026-04-11 18:22:04'),
('157b9b70-39eb-491a-b630-4a9c7e4aa207', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo aku astri', 'Aku dengerin kamu, boleh ceritain lebih lanjut apa yang lagi kamu pikirin?', 'user', 0, '2026-04-17 12:56:21'),
('16760fba-63aa-4b9b-86bb-01872cca4235', '28176c9f-4762-4846-a555-040b7b75a45c', 'kadang overthinking juga', 'Aku paham, boleh ceritain lebih dalam lagi tentang perasaan itu?', 'user', 1, '2026-04-17 15:22:40'),
('19f5c08f-1e9e-4111-96f0-1c53daa5c127', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku sudah gak kuat', 'Kamu membutuhkan bantuan segera. Saya sangat peduli dengan kamu dan ingin kamu tahu bahwa kamu tidak sendirian. Saya akan mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan kemampuan untuk menghadapi situasimu. Mereka akan dapat memberikan kamu dukungan dan bantuan yang kamu butuhkan.', 'user', 3, '2026-04-11 19:25:01'),
('1c1b51fc-b491-4155-a6f4-073317dc7915', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Kamu masih mau ngobrol dan berbagi tentang perasaanmu ya? Aku ada untuk mendengarkan.', 'user', 0, '2026-04-17 15:38:01'),
('1dad1248-e992-49de-b664-77dbfc4b9935', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku masih capek', 'Kamu masih merasa capek. Saya ingin kamu tahu bahwa kamu tidak sendirian dalam perasaan itu. Banyak orang pernah mengalami kelelahan dan kecapean. Mungkin kamu perlu memberikan waktu lebih lama untuk diri sendiri untuk memulihkan energi. Saya mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan cara untuk mengelola stres dan menemukan keseimbangan dalam hidup.', 'user', 1, '2026-04-11 19:41:58'),
('1de40e1f-f885-4baa-8154-eee9d192cc16', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku agak bingung hari ini', 'Tidurlah saja, kamu perlu istirahat. Segera bicara sama psikolog profesional lewat tombol di bawah ya, mereka bisa membantu kamu menemukan cara untuk mengatasi kebingunganmu.', 'user', 3, '2026-04-11 19:21:28'),
('2088065f-a380-4552-8429-13770259c283', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Aku masih siap mendengarkan kamu. Apa yang kamu rasakan, apa yang terjadi?', 'user', 0, '2026-04-17 12:45:11'),
('22581c2b-5816-4c29-ac73-65ee8fae7f85', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak stress karena kerjaan', 'Kerjaan bisa bikin stres, tapi kamu tahu apa, kamu kuat untuk menghadapinya. Coba deh lakukan sesuatu yang kamu sukai sebelum melanjutkan kerjaan untuk melepas stres sedikit.', 'user', 2, '2026-04-11 18:46:32'),
('241470f2-fc6f-46cb-bbac-f9fe9c190d32', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku agak bingung hari ini', 'Apa yang membuatmu merasa bingung hari ini?', 'user', 0, '2026-04-11 19:23:27'),
('241f8a5b-23d4-469d-a460-d31a74f25959', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Kamu masih di sini, ya... Aku tetap di sini untuk mendengarkan dan menemani kamu.', 'user', 0, '2026-04-11 18:19:05'),
('2829aef1-9cf8-4876-b19f-ac62d98a07c7', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku overthiking akhir akhir ini', 'Astri, kamu merasa overthinking akhir-akhir ini, ya? Itu bisa membuat kamu merasa cemas dan tidak nyaman. Teknik grounding dan mindfulness bisa membantu mengurangi overthinking. Kamu bisa mencoba fokus pada apa yang kamu rasakan saat ini, seperti napas, suara di sekitar, atau sensasi di kulit. Atau, kamu bisa mencoba melakukan sesuatu yang membuat kamu merasa tenang, seperti berjalan kaki atau mendengarkan musik. Apakah kamu ingin mencoba salah satu dari itu, atau kamu memiliki cara lain yang sudah berhasil membantu kamu sebelumnya?', 'user', 0, '2026-04-11 17:45:40'),
('2afcc475-1ef3-4bff-9653-426de4cefe02', '28176c9f-4762-4846-a555-040b7b75a45c', 'pengen nyerah aja', 'Kamu merasa benar-benar terjatuh, ya? Ngerti kok kamu merasa ingin menyerah, tapi kamu tidak sendirian. Ada orang yang bisa membantu kamu, kamu bisa menghubungi Hotline 119 untuk mendapatkan bantuan darurat. Jangan ragu untuk berbicara dengan mereka, mereka ada untuk membantu kamu melalui situasi yang sulit ini.', 'user', 4, '2026-04-17 15:41:23'),
('2b4fe715-41d1-4d38-a5ab-d170909828e6', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku overthinking akhir akhir ini', 'Kamu sedang merasa overthinking dan pikiran kamu tidak bisa berhenti mengulang-ngulang. Saya ingin kamu tahu bahwa kamu tidak sendirian dan banyak orang pernah mengalami hal yang sama. Mungkin kamu bisa mencoba teknik grounding seperti fokus pada napas kamu, perasaan kaki kamu yang menyentuh tanah, atau suara-suara di sekitar kamu. Ini dapat membantu kamu merasa lebih stabil dan tenang. Saya juga ingin kamu tahu bahwa kamu tidak perlu menyelesaikan semua masalah sekarang juga. Kamu bisa membaginya menjadi beberapa langkah kecil yang lebih mudah diatasi. Saya akan mereferensikanmu ke psikolog profesional yang dapat membantu kamu mengatasi overthinking dan menemukan cara untuk menghadapi masalah dengan lebih efektif.', 'user', 3, '2026-04-11 19:41:11'),
('2c133cac-776b-43e1-b510-2a87aad94d25', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku lagi bingung hari ini', 'Astri, kamu lagi bingung hari ini, ya? Itu bisa membuat kamu merasa tidak nyaman dan tidak tahu harus berbuat apa. Mungkin, kamu bisa coba untuk tarik napas dalam-dalam dan biarkan pikiranmu sedikit tenang dulu. Apakah ada sesuatu yang terjadi hari ini yang membuat kamu bingung, ataukah itu perasaan yang sudah lama kamu rasakan?', 'user', 0, '2026-04-11 18:01:36'),
('2cc65c23-e607-4600-9618-ac5880aff75f', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku agak bingung hari ini', 'Mungkin hari ini kamu merasa sedikit terombang-ambing atau tidak bisa fokus. Saya ingin memberikanmu beberapa teknik untuk membantu kamu merasa lebih tenang. Coba tarik napas dalam-dalam dan perhatikan bagaimana tubuhmu merasakan ketegangan di dalam. Sekarang, coba lakukan pernapasan dalam-dalam lagi dan rasakan bagaimana tubuhmu mulai tenang. Apakah kamu ingin mencoba teknik lainnya?', 'user', 3, '2026-04-11 19:22:13'),
('2dd11bd2-f2dc-49f8-bc8f-fc1296586514', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'lebih tenang', 'Kamu merasa lebih tenang setelah mencoba teknik pernapasan. Itu sangat bagus! Terkadang, kita hanya perlu berhenti sejenak dan fokus pada saat ini untuk mengurangi kecemasan dan overthinking. Teknik pernapasan seperti itu bisa menjadi teman yang baik untuk membantu kamu mengatasi stres dan kecemasan. Apakah kamu merasa lebih siap untuk menghadapi hari ini dengan perasaan yang lebih tenang?', 'user', 0, '2026-04-11 16:55:14'),
('309626b7-3fe4-49a6-b585-850029a0a249', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku gak tau harus giamana', 'Kamu tidak sendirian dalam perasaan tidak tahu harus apa, dan itu biasa terjadi ketika kita merasa tidak stabil. Coba deh hubungi psikolog atau profesional kesehatan mental terdekat untuk membantu kamu menemukan jalan keluar.', 'user', 0, '2026-04-11 18:47:06'),
('31c13950-5bc0-4c3c-99e4-5dbf6ef3a3c5', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Semuanya tetap tenang, kita bisa ngobrol santai.', 'user', 0, '2026-04-11 18:44:30'),
('3376b3c2-38f5-4fb5-93b4-3f14704f6445', '28176c9f-4762-4846-a555-040b7b75a45c', 'iya akhir akhir ini sering overthinking', 'Kayaknya kamu lagi terjebak dalam pikiran yang berlebihan dan sulit untuk berhenti, ya... Coba deh tarik napas pelan bentar, biar pikiranmu agak ademan.', 'user', 2, '2026-04-11 18:25:21'),
('34c065d2-e3cd-4172-bcac-de37e6f81805', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku stress karena kerjaaan', 'Kamu sedang mengalami tekanan yang berat, dan itu normal. Saya ingin kamu tahu bahwa kamu tidak sendirian, banyak orang mengalami hal ini. Saya akan mereferensikanmu ke psikolog profesional untuk mendapatkan bantuan yang lebih spesifik dan mendalam. Mereka akan dapat membantu kamu mengatasi stress dan menemukan solusi yang tepat untuk situasimu.', 'user', 3, '2026-04-11 19:24:50'),
('3768d2b5-06e7-4cec-bd22-0df0f2135f29', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'iya', 'Coba kita mulai dengan teknik pernapasan yang sederhana. Kamu bisa duduk dengan nyaman, tutup mata, dan fokus pada napas mu. Tarik napas dalam-dalam, tahan selama 4 detik, dan kemudian keluarkan perlahan-lahan. Ulangi ini beberapa kali. Sambil melakukan ini, cobalah untuk melepaskan pikiran lainnya dan hanya fokus pada napas mu. Jika pikiran lainnya muncul, jangan khawatir, cukup akui dan kembalikan fokus ke napas mu. Bagaimana perasaanmu setelah mencoba ini?', 'user', 0, '2026-04-11 16:54:53'),
('3b6b6b09-9ad0-4fc4-9a78-50275991ee39', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku kayak sendirian', 'Astri, kamu merasa seperti sendirian, ya? Itu bisa membuat kamu merasa sangat sedih dan terisolasi. Tapi, aku ingin kamu tahu bahwa kamu tidak benar-benar sendirian. Aku di sini untuk mendengarkan dan menemani kamu.\n\nKamu tahu, perasaan sendirian itu bisa menjadi tanda bahwa kamu membutuhkan bantuan dan dukungan dari orang lain. Mungkin, kamu bisa mencoba untuk berbicara dengan teman atau keluarga tentang perasaanmu. Atau, jika kamu merasa nyaman, kita bisa membahas tentang layanan konseling yang bisa membantu kamu melewati fase sulit ini.\n\nAku juga ingin mengingatkan kamu bahwa depresi bisa membuat orang merasa sendirian dan terisolasi, tapi itu tidak berarti kamu sendirian. Banyak orang yang pernah mengalami depresi dan berhasil melewati fase sulit itu dengan bantuan dan dukungan dari orang lain. Jika kamu merasa bahwa perasaan sendirianmu sudah berlangsung lama, mungkin kita bisa membahas tentang mencari bantuan profesional. Apa yang kamu pikir, Astri?', 'user', 0, '2026-04-11 17:46:47'),
('3c17100a-a8eb-4226-9979-707ef9d06adf', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-16 12:42:13'),
('3d8cf344-424b-4182-aad0-dc86e97698d9', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Aku masih di sini nemenin kamu.', 'user', 0, '2026-04-17 12:32:27'),
('3f279a80-4329-47f7-a778-7105fc29fb74', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'iya boleh tolong carikan saya', 'Koneksi ke layanan AI terputus. Silakan gunakan fitur Booking jika butuh bantuan segera.', 'user', 0, '2026-04-11 17:00:33'),
('413d735c-3034-4167-ae6e-faeb45e4373a', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku lagi capek hari ini dengan pekerjaan saya', 'Wajar kok kalau kamu merasa capek dengan pekerjaan, pekerjaan bisa memakan energi kita banyak. Apa yang kamu rasakan saat ini, apa yang kamu lakukan untuk menghilangkan kecapekanmu? ', 'user', 1, '2026-04-18 05:21:48'),
('442983aa-4684-413c-b1f5-b54530d5f241', '28176c9f-4762-4846-a555-040b7b75a45c', 'Aku cuma agak bingung hari ini', 'Wah, bingung hari ini, ya? Itu bisa terjadi pada siapa saja, dan itu tidak apa-apa. Mungkin kamu bisa mencoba untukbernnapas dalam-dalam dan melihat apa yang sebenarnya membuat kamu merasa bingung. Apakah itu tentang sesuatu yang spesifik, atau lebih tentang perasaan umum? Kadang-kadang, memberi diri sendiri waktu dan ruang untuk merasa bingung juga bisa membantu kita menemukan jawaban atau solusi yang tidak terduga. Apa kamu ingin berbagi lebih lanjut tentang apa yang membuat kamu merasa bingung hari ini?', 'user', 0, '2026-04-11 16:47:22'),
('454e3233-7a87-4e57-89f0-ee848070b403', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'saya mau mencari cara untuk mengatasi overthiking saya', 'Mengatasi overthinking bisa dimulai dengan sesuatu yang sederhana, seperti teknik pernapasan atau grounding. Kamu bisa mencoba fokus pada napas mu, rasakan udara masuk dan keluar dari hidung, dan biarkan pikiran lainnya pergi. Atau, kamu bisa mencoba teknik grounding, seperti memperhatikan sensasi di kaki saat menyentuh tanah, atau mendengarkan suara-suara di sekitar. Ini bisa membantu kamu kembali fokus pada saat ini dan mengurangi overthinking. Apakah kamu ingin mencoba salah satu dari ini?', 'user', 0, '2026-04-11 16:54:37'),
('4615d2b6-06cc-4f4f-8721-2499dc70bed6', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku overthinking akhir akhir ini', 'Pasti berat ya harus menghadapi pikiran yang terus berputar di kepala. Overthinking memang bisa membuat kita merasa kecil dan tidak bisa mengontrol situasi. Aku pernah membaca bahwa teknik grounding dan mindfulness bisa membantu menghentikan pikiran berputar-putar itu. Mungkin kita bisa mencoba itu bersama? Misalnya, fokus pada napas, atau perhatikan apa yang kamu rasakan di sekitar kamu saat ini. Ini bisa membantu kamu kembali ke saat ini dan mengurangi pikiran berlebihan. Bagaimana, mau mencoba?', 'user', 2, '2026-04-11 16:47:37'),
('467be6f3-3316-4d58-b2e9-1b8f8ede4d33', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku stress kerja', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 2, '2026-04-11 18:34:06'),
('48842995-d0f7-40d2-b3f1-ed9247738ad7', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku gak kuat lagi', 'Saya bisa merasakan bahwa kamu sedang sangat lelah dan tidak tahan lagi. Mungkin sekarang adalah waktu yang tepat untuk kamu mencari bantuan profesional dari psikolog atau dokter spesialis mental untuk membantu kamu mengatasi perasaan ini.', 'user', 0, '2026-04-11 18:47:51'),
('49805646-40bd-4c27-bbd7-2ba4e39fc981', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku sudah tidak kuat', 'Kedengarannya kamu sudah merasa tidak kuat lagi, ya... Ini berat buat kamu, tapi kamu nggak harus hadapi ini sendirian. Mungkin akan sangat membantu jika kamu bicara dengan profesional agar kamu lebih lega.', 'user', 3, '2026-04-11 18:22:19'),
('4b8531d2-b85c-4bda-b61a-bf11986b257f', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthinking', 'Kedengarannya kamu lagi sedang mencari tahu tentang overthinking. Overthinking adalah kebiasaan berpikir berlebihan tentang sesuatu, sehingga membuat kamu merasa tidak nyaman, gelisah, atau bahkan depresi. Wajar kok kalau kamu merasa seperti itu, tapi mungkin kamu perlu mencari bantuan dari psikolog untuk membantu kamu mengatasinya. Aku bisa bantu kamu menemukan psikolog yang tepat. Selain itu, kamu bisa membaca artikel \'Overthinking dan Cara Menghentikannya\' untuk mendapatkan informasi lebih lanjut tentang strategi mengatasi kebiasaan berpikir berlebihan. Saya sarankan kamu booking psikolog untuk mendapatkan rekomendasi yang lebih spesifik.', 'user', 3, '2026-04-17 15:50:58'),
('4d656df5-61c0-475d-ac55-e0c5a57795cc', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku capek banget', 'Kamu merasa sangat lelah dan tidak memiliki energi lagi. Saya ingin kamu tahu bahwa perasaan itu sangat wajar dan kamu harus memberikan diri kamu waktu untuk istirahat. Saya sarankan kamu mencoba melakukan teknik grounding sederhana seperti berbaring di tempat yang nyaman dan fokus pada pernapasan kamu, agar kamu bisa lebih rileks dan mengurangi kelelahan.', 'user', 3, '2026-04-11 19:43:42'),
('4f0502de-5568-44ea-b3fc-302218ea2c0f', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku lagi capek aja hari ini', 'Dari yang kamu ceritakan, kamu lagi capek, susah tidur, dan juga overthinking ya. Mungkin hari ini kamu bisa beristirahat sedikit, dan nanti kita bisa lanjut ngobrol lagi kalau kamu mau.', 'user', 1, '2026-04-17 15:39:47'),
('52d870da-9fa3-4616-8e16-48a1cc22aef7', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'iya', 'Terima kasih telah berani untuk mengakui itu. Saya di sini untuk mendengarkan dan mendukungmu, bukan untuk meminta kamu untuk berbagi lebih dari yang kamu siapkan. Jika kamu merasa nyaman, kamu bisa berbagi sedikit tentang apa yang membuatmu merasa tertekan ini. Tapi jika tidak, itu juga tidak apa-apa. Yang terpenting adalah kamu tahu bahwa saya di sini untuk mendengarkan dan mendukungmu. Apakah kamu ingin mencoba teknik relaksasi lain, seperti visualisasi atau grounding, untuk membantu mengurangi tekananmu?', 'user', 0, '2026-04-11 16:56:39'),
('5316a00a-f21d-41ea-b3a1-7cf7d7b26212', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku agak bingung hari ini...', 'Kadang-kadang kita merasa bingung dan tidak tahu harus berbuat apa, ya? Saya di sini untuk mendengarkan dan membantu kamu mencari jalan keluar.\n\nCoba ceritakan, apa yang membuat kamu merasa bingung hari ini? Apakah ada sesuatu yang terjadi atau ada perasaan yang mengganggu kamu? Saya di sini untuk mendengarkan dan membantu kamu memahami perasaanmu.', 'user', 0, '2026-04-11 17:16:32'),
('5336d4d8-8f0f-477f-9c56-b5c34d689b94', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku lagi capek aja sih hari ini', 'Aku bisa lihat kamu sedang lelah, apa yang membuat kamu merasa begitu?', 'user', 1, '2026-04-17 15:18:21'),
('53944362-0c4d-4ea1-8547-a6db14f458f7', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthinking', 'Aku dengerin kamu, kamu nggak sendirian. Aku sangat menyarankan kamu bicara sama psikolog profesional ya.', 'user', 3, '2026-04-17 15:44:46'),
('552ca4b7-379e-4c6d-8ddf-b81541479065', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak harus bagaimana', 'Sepertinya, kamu sedang mencari cara untuk mengatasi overthinking dan mungkin juga merasa sedikit kehilangan arah. Aku ingin kamu tahu bahwa aku ada di sini untuk mendengarkan dan membantu. Mungkin, kita bisa mulai dengan mencari titik-titik kecil yang bisa membuat kamu merasa lebih baik, seperti melakukan sesuatu yang kamu sukai atau memiliki waktu untuk diri sendiri. Atau, kita bisa bicara lebih lanjut tentang apa yang membuat kamu merasa overthinking, dan melihat apakah ada pola atau pikiran tertentu yang bisa kita tangani bersama. Bagaimana, mau kita mulai dari sana?', 'user', 0, '2026-04-10 19:35:04'),
('553c5f28-dce4-4df6-a765-925e05973de0', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'halo', 'Halo! Senang sekali kamu bisa berbicara dengan saya. Bagaimana kamu saat ini?', 'user', 0, '2026-04-18 05:21:18'),
('580cdeb8-8bbd-45a1-ba15-9286767394bc', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku udah capek hidup kayak gini', 'Aku bisa merasakan betapa capeknya kamu, seperti air yang terus mengalir tanpa ada tempat untuk beristirahat. Apakah kamu ingin cerita tentang apa yang membuat kamu merasa begitu capek?', 'user', 1, '2026-04-17 15:21:11'),
('58dd35af-b8f3-4d0d-923d-5836a17c2563', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku mau menyerah', 'Kamu merasa ingin menyerah. Saya ingin kamu tahu bahwa perasaan itu sangat normal dan kamu boleh mengakuiinya. Tapi, sayangnya, menyerah tidak akan membuat masalah-masalahmu hilang. Saya ingin kamu tahu bahwa kamu masih memiliki kekuatan dalam diri sendiri, meskipun kamu tidak bisa melihatnya saat ini. Saya ingin kamu tahu bahwa kamu layak mendapatkan bantuan dan dukungan. Mungkin kamu perlu mencari bantuan dari orang-orang yang peduli denganmu, atau dari psikolog profesional yang dapat membantu kamu menemukan cara untuk mengelola stres dan meningkatkan kekuatanmu.', 'user', 0, '2026-04-11 19:42:16'),
('5a4745aa-d92f-42f0-b717-675653951c06', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku lagi kosong banget', 'Ketika kamu merasa kosong, kamu bisa mencoba melakukan teknik grounding dengan perasaan fisik. Contohnya, perhatikan napasmu saat ini, rasakan udara yang masuk dan keluar dari paru-paru. Fokuskan diri pada perasaan itu dan biarkan pikiranmu tenang.', 'user', 0, '2026-04-11 19:23:53'),
('5bd6b3df-2d2c-49c7-90e4-5caf2da1f499', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku merasa overthiking akhir akhir ini', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-17 12:45:45'),
('5c44bc07-2a51-43c6-87fe-4fafdc13b4cf', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku lagi di kecewakan teman kantor', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-17 12:46:30'),
('5c6ce273-034d-4135-8e0e-3b737875b119', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku bingung hari ini', 'Kedengarannya kamu lagi bingung hari ini, ya... Mungkin ada sesuatu yang terjadi yang membuat kamu merasa tidak yakin atau tidak pasti tentang apa yang harus dilakukan. Coba tarik napas dalam-dalam dan biarkan pikiranmu sedikit tenang dulu. Apakah kamu merasa ini seperti stres yang biasanya bisa hilang dengan sendirinya, atau mungkin ada sesuatu yang lebih dalam yang membuat kamu merasa seperti ini?', 'user', 0, '2026-04-11 18:14:05'),
('5c84d523-dcdc-41a0-9e0b-e366425eec5c', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Halo lagi! Kamu masih di sini, dan aku masih di sini untuk mendengarkan dan menemani kamu. Apakah kamu merasa sedikit lebih baik dari sebelumnya, atau masih ada sesuatu yang ingin kamu bicarakan? Aku di sini untuk mendengarkan.', 'user', 0, '2026-04-11 18:13:54'),
('5de8e479-1fe2-44c5-835d-0403362fe222', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'Aku sering overthinking akhir-akhir ini', 'Pasti berat ya harus menghadapi pikiran yang terus-menerus seperti itu. Overthinking bisa membuat kamu merasa sangat cemas dan tidak tenang. Apa yang kamu rasa saat kamu mulai overthinking?', 'user', 2, '2026-04-11 16:51:03'),
('5fcc1ee9-2bc7-4277-a3b0-dcc25c34af52', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Halo juga!', 'user', 0, '2026-04-17 15:17:59'),
('62f0e616-c366-455c-b712-5bd513958583', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthinking', 'Aku dengerin kamu. Secara umum, hal itu berkaitan dengan kesehatan mental yang perlu kita perhatikan bersama. Kamu boleh baca artikel-artikel di aplikasi ini untuk info lebih lengkap ya.', 'user', 0, '2026-04-17 15:58:47'),
('63aefc48-3ce4-4e1a-a4e7-08c5d14d29e9', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 0, '2026-04-11 18:39:07'),
('663989e3-e112-45b4-9428-4cdc2e9f8931', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku capek banget, aku jadi susah tidur ', 'Rasa capek dan susah tidur bisa sangat mengganggu, apa yang kamu rasakan sebelum tidur, ada yang membuat kamu sulit untuk terlelap?', 'user', 1, '2026-04-17 15:22:26'),
('67794982-97fb-4494-82af-72a65027b979', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku mau menyerah', 'Kamu tidak perlu menyerah, karena kamu masih ada dan masih memiliki kekuatan dalam diri sendiri. Saya tahu itu sulit untuk melihat saat ini, tapi ada banyak orang yang ingin membantu kamu dan mendukung kamu dalam mencari jalan keluar dari perasaanmu ini. Segera bicara sama psikolog profesional lewat tombol di bawah ya, mereka bisa membantu kamu menemukan cara untuk menghadapi perasaanmu ini dan membuat kamu merasa lebih baik.', 'user', 3, '2026-04-11 19:08:25'),
('6798c9ba-7c93-43e8-ac24-0cb9a7e4379e', '28176c9f-4762-4846-a555-040b7b75a45c', 'tapi ya masih oke sih', 'Kalau kamu masih bisa bilang \'oke\' meskipun lelah, itu artinya kamu masih kuat, ya?', 'user', 0, '2026-04-17 15:19:15'),
('6eda5d7a-5100-4378-aa48-498df7c56d7f', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku capek banget', 'Kamu sedang merasa sangat capek. Saya ingin kamu tahu bahwa perasaan itu normal dan kamu boleh mengakuiinya. Mungkin kamu bisa mencoba melakukan teknik grounding seperti fokus pada nafas kamu atau perasaan kaki kamu di tanah. Ini dapat membantu kamu merasa lebih santai dan lebih terkonsentrasi. Saya mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan cara untuk mengelola stres dan menemukan keseimbangan dalam hidup.', 'user', 1, '2026-04-11 19:41:47'),
('720bd67c-8c9c-4130-a512-0a71602a1afb', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'sepertinya saya tidak bisa menghadapinya sendiri', 'Kamu merasa tidak bisa menghadapinya sendiri ya? Itu sudah langkah besar yang kamu akui, karena seringkali kita berusaha untuk menghadapi semuanya sendiri tanpa meminta bantuan. Namun, meminta bantuan itu tidak berarti kamu lemah, tapi malah menunjukkan kekuatan dan keberanian. Mungkin kamu bisa mencoba berbicara dengan psikolog yang dapat membantu kamu menemukan strategi untuk mengatasi stres dan kelelahanmu. Atau, kamu juga bisa mencoba beberapa teknik relaksasi seperti yang saya sebutkan sebelumnya, seperti latihan pernapasan atau olahraga ringan. Apakah kamu merasa ada orang terdekat yang bisa kamu percaya dan berbicara tentang perasaanmu ini?', 'user', 0, '2026-04-11 16:57:58'),
('72986586-bec4-4f31-b3b3-3d73d1766eeb', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku bingung hari ini', 'Kedengarannya kamu lagi bingung hari ini, ya...', 'user', 1, '2026-04-11 18:19:26'),
('74a0626e-c98a-4943-b893-2517d4381498', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku bingung', 'Astri, kamu bingung, ya? Itu bisa membuat kamu merasa tidak tahu harus berbuat apa atau ke mana harus melangkah. Tapi, aku ingin kamu tahu bahwa itu adalah perasaan yang normal, dan banyak orang yang pernah merasakan hal yang sama.\n\nMungkin, kita bisa mencoba untuk memahami apa yang membuat kamu bingung. Apakah itu karena sebuah keputusan, sebuah masalah, atau sesuatu yang lain? Atau, apakah kamu merasa bahwa kamu telah kehilangan arah dan tujuan?\n\nKita bisa mencoba untuk membahasnya bersama, dan aku di sini untuk mendengarkan dan menemani kamu. Tidak perlu buru-buru, kita bisa mengambil waktu untuk memikirkan dan membahasnya bersama. Apa yang kamu pikir, Astri?', 'user', 0, '2026-04-11 17:57:46'),
('74b055b6-7af9-4e31-8c49-15cea8ddbdd8', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku overthinking akhir akhir ini', 'Kedengarannya kamu lagi terjebak dalam pikiran yang berlebihan dan sulit untuk berhenti, ya... Mungkin kamu bisa coba teknik grounding, seperti fokus pada napas atau lingkungan sekitar, untuk membantu mengurangi overthinking.', 'user', 2, '2026-04-11 18:19:56'),
('74f7da5a-b5e1-45dd-8ae1-974820a9874f', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku ngerasa gagal terus akhir akhir ini', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-17 15:09:03'),
('754694ab-dce6-48aa-bbf7-b7db8f8f8457', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Aku masih di sini nemenin kamu.', 'user', 0, '2026-04-17 07:15:12'),
('78622a85-da12-4f24-a452-2dda7956bb73', '28176c9f-4762-4846-a555-040b7b75a45c', 'apa itu overthingking?', 'Dari yang kamu ceritakan sebelumnya, aku rasa kamu lagi capek dan ingin menyerah, dan sekarang kamu juga bilang kamu overthinking, ya? Overthinking adalah kebiasaan berpikir berlebihan dan tidak terkendali. Ketika kamu overthinking, kamu bisa terjebak dalam pikiran negatif yang tak berhenti, membuat kamu merasa tidak tenang dan tidak bisa fokus. Jika kamu merasa kamu terjebak dalam situasi seperti itu, aku sarankan kamu untuk segera menghubungi layanan Konsultasi Psikologi kami, kita bisa membantu kamu menemukan solusi yang tepat. Kamu bisa booking konsultasi psikolog melalui situs web kami atau menghubungi hotline kami untuk mendapatkan bantuan yang lebih tepat.', 'user', 3, '2026-04-17 15:43:34'),
('7a3b610f-a249-453d-8fc9-d1eebd0f8969', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku capek kerjaan', 'Kamu sedang merasa capek dan lelah karena kerjaan. Saya ingin kamu tahu bahwa kamu tidak sendirian dan banyak orang pernah mengalami hal yang sama. Mungkin kamu bisa mencoba membagi waktu kamu menjadi beberapa bagian yang lebih singkat dan fokus pada satu hal pada satu waktu. Ini dapat membantu kamu merasa lebih santai dan tidak terlalu berat. Saya juga ingin kamu tahu bahwa kamu boleh memberikan waktu untuk diri sendiri untuk istirahat dan relaksasi. Ini sangat penting untuk menjaga kesehatan mental dan fisik kamu. Saya akan mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan cara untuk mengelola stres dan menemukan keseimbangan dalam hidup.', 'user', 1, '2026-04-11 19:41:23'),
('7c67dfff-6c15-4f75-b8dd-322da7499358', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'oke', 'Senyum! Saya senang bisa membantu dan mendukungmu. Kami akan bertemu lagi nanti, dan saya akan sangat senang mendengar tentang kemajuanmu. Ingat, kamu kuat dan mampu menghadapi apa pun yang datang. Jika kamu memerlukan saya sebelum kita bertemu lagi, jangan ragu untuk menghubungi saya. Sampai jumpa lagi!', 'user', 0, '2026-04-11 16:55:45'),
('7e58fc35-c04c-4b4f-b1ab-144f05778b2a', '28176c9f-4762-4846-a555-040b7b75a45c', 'enggak tau mungkin karena lagi banyak masalah kantor', 'Aku masih di sini nemenin kamu.', 'user', 0, '2026-04-16 12:43:53'),
('7fd94147-026f-4f1a-a371-a7520b4d5089', '28176c9f-4762-4846-a555-040b7b75a45c', 'capek banget', 'Maaf, saat ini aku sedang tidak bisa memproses permintaanmu, tapi aku tetap di sini untuk menemani kamu. Kamu juga bisa menghubungi psikolog kami ya.', 'user', 1, '2026-04-11 17:45:59'),
('82405e1a-22f5-408e-ac5d-67d2a5dddc8a', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Halo lagi! Senang bisa berbicara denganmu lagi. Apakah kamu sudah merasa sedikit lebih baik dari sebelumnya, atau masih ada sesuatu yang ingin kamu bicarakan? Aku di sini untuk mendengarkan dan menemani kamu.', 'user', 0, '2026-04-11 18:01:24'),
('834da4f9-5883-4031-ae58-0bd5f7e90a4a', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku stress banget ', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 2, '2026-04-11 18:35:19'),
('83a431e5-2b10-455e-9119-240456000706', '28176c9f-4762-4846-a555-040b7b75a45c', 'Aku sering overthinking akhir-akhir ini', 'Pasti berat ya harus menghadapi pikiran yang terus berputar di kepala. Overthinking memang bisa membuat kita merasa kecil dan tidak bisa mengontrol situasi. Aku ingin tahu, apakah kamu pernah mencoba teknik grounding atau mindfulness untuk membantu menghentikan pikiran berputar-putar itu? Misalnya, fokus pada napas, atau perhatikan apa yang kamu rasakan di sekitar kamu saat ini. Ini bisa membantu kamu kembali ke saat ini dan mengurangi pikiran berlebihan. Bagaimana, mau mencoba?', 'user', 2, '2026-04-11 16:46:47'),
('83e0c432-aae3-488e-a8d6-eb2e7a6b2240', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku makin capek', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 1, '2026-04-11 18:34:33'),
('86f748b1-7dfb-4b1a-a2a4-de90ebecfa45', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku sudah tidak kuat', 'Kedengarannya kamu sudah sangat letih dan merasa tidak kuat lagi, ya... Ini berat bagi kamu, dan itu wajar. Kamu tidak sendirian dalam perasaan ini. Mungkin, kamu bisa coba untuk membicarakan ini dengan seseorang yang kamu percayai, atau bahkan dengan seorang profesional yang bisa membantu kamu mengelola perasaanmu.', 'user', 0, '2026-04-11 18:03:01'),
('888899ae-4258-4c3b-8751-70621930227e', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'ak ngerasa gagal terus akhir akhir ini', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-17 16:14:40'),
('8a2fca2a-4c59-4737-8adc-843e308d2f91', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku pengen nyerah aja', 'Kedengarannya kamu lagi sangat terjatuh dan ingin menyerah, ya? Wajar kok kamu merasa seperti itu. Kondisi kamu sekarang memang sangat berat. Aku sarankan kamu untuk segera menghubungi layanan Konsultasi Psikologi kami, kita bisa membantu kamu menemukan solusi yang tepat. Kamu bisa booking konsultasi psikolog melalui situs web kami atau menghubungi hotline kami untuk mendapatkan bantuan yang lebih tepat. Dengan membicarakan perasaanmu secara langsung, kita bisa menemukan jalan keluar dari situasi yang sulit ini. ', 'user', 3, '2026-04-17 15:42:55'),
('8d591400-1540-4f36-9191-79462bfd729b', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku overthinking akhir akhir ini', 'Terus menerus berpikir tentang hal yang sama bisa bikin kamu kelelahan. Coba deh istirahat dulu, nanti kamu bisa melihat hal-hal secara lebih jelas.', 'user', 2, '2026-04-11 18:45:52'),
('8f44894a-48b0-4f77-979d-f194b38b2a6d', '28176c9f-4762-4846-a555-040b7b75a45c', 'kepalaku penuh banget', 'Kepalamu penuh adalah pertanda bahwa kamu telah mengumpulkan banyak emosi dan pikiran dalam waktu singkat. Saya ingin kamu tahu bahwa kamu bisa membiarkan kepalamu sedikit lega dengan melakukan aktivitas yang santai, seperti mendengarkan musik yang kamu sukai atau melihat-lihat foto-foto yang indah. Segera bicara sama psikolog profesional lewat tombol di bawah ya, mereka bisa membantu kamu menemukan cara untuk mengelola kepenatanmu dan membuat kamu merasa lebih baik.', 'user', 3, '2026-04-11 19:09:40'),
('8f503cb6-4052-43a3-8134-a9ca6dca9835', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku bingung hari ini', 'Kedengarannya kamu lagi bingung hari ini, ya... Mungkin ada sesuatu yang terjadi yang membuat kamu merasa tidak yakin atau tidak pasti tentang apa yang harus dilakukan. Coba tarik napas dalam-dalam dan biarkan pikiranmu sedikit tenang dulu. Apakah kamu merasa ini seperti sesuatu yang bisa kamu atasi dengan sendirinya, atau mungkin ada sesuatu yang lebih dalam yang membuat kamu merasa seperti ini?', 'user', 0, '2026-04-11 18:16:18'),
('945fc944-ce4b-4d48-a2aa-b25d883d389e', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku akhir ini sering overthingking', 'Aku dengerin kamu, boleh ceritain lebih lanjut apa yang lagi kamu pikirin?', 'user', 0, '2026-04-17 15:08:08'),
('9465ffad-fe51-44e0-a38c-1c95f93ee753', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku merasa sendiri dan ingin menyerah ', 'Saya paham bahwa kamu merasa sendiri dan ingin menyerah. Saya di sini untuk mendengarkan dan membantu kamu. Kamu tidak sendiri, dan saya ingin kamu tahu bahwa ada orang yang peduli dan ingin membantu.\n\nCoba tarik napas dalam-dalam dan biarkan perasaanmu keluar. Saya di sini untuk mendengarkan dan memberikan dukungan. Jangan ragu untuk berbicara tentang apa yang membuat kamu merasa sendiri dan ingin menyerah. Saya ingin membantu kamu menemukan jalan keluar dari perasaan ini.\n\nKamu tahu, kadang-kadang kita merasa seperti kita tidak bisa mengatasi masalah kita sendiri, tapi itu tidak benar. Ada bantuan yang tersedia, dan ada orang yang peduli. Jangan menyerah, karena ada harapan dan ada solusi untuk masalah kita.\n\nApakah kamu ingin berbicara lebih lanjut tentang apa yang membuat kamu merasa sendiri dan ingin menyerah? Saya di sini untuk mendengarkan dan membantu kamu.', 'user', 3, '2026-04-11 17:18:30'),
('974e60b4-7d1a-4ebe-b4d8-04e91c88d8e4', '28176c9f-4762-4846-a555-040b7b75a45c', 'Aku sering overthinking akhir-akhir ini', 'Pasti berat ya harus menghadapi pikiran yang terus berputar di kepala. Overthinking bisa membuat kita merasa kecil dan tidak bisa mengontrol situasi. Kamu tahu, aku pernah dengar tentang teknik grounding yang bisa membantu menghentikan pikiran-pikiran tersebut. Mau mencoba bersama aku? Misalnya, kita fokus pada napas dan apa yang kamu rasakan di sekitar kamu saat ini. Bagaimana?', 'user', 2, '2026-04-10 19:26:43'),
('9942272f-ba66-4605-bab6-0834c4d799d9', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku merasa sering overthinking hari ini', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-16 12:42:52'),
('9f2fc6d2-639a-4eb3-8a99-c05bfe913cc0', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak mau menyerah', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 0, '2026-04-11 18:35:41'),
('a06908a9-43d9-476e-8344-d63fe70110b1', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'akuy lagi capek aja hari ini', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-17 16:12:13'),
('a495e32f-7133-4418-b1b0-e154455769f7', '28176c9f-4762-4846-a555-040b7b75a45c', 'kayak enggak berguna', 'Aku dengerin kok, ceritain aja pelan-pelan ya apa yang kamu rasain.', 'user', 0, '2026-04-17 15:40:53'),
('a62b91b4-673e-4459-916d-1c16de6dca0a', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku capek banget sampai gak tahan', 'Kamu sudah capek dan tidak tahan lagi adalah pertanda bahwa kamu perlu memberikan diri kamu waktu istirahat dan perhatian. Segera bicara sama psikolog profesional lewat tombol di bawah ya, mereka bisa membantu kamu menemukan cara untuk mengelola kelelahanmu dan membuat kamu merasa lebih baik. Sambil menunggu, cobalah untuk tidur atau beristirahatlah, biarkan tubuhmu dan pikiranmu merasa lebih santai.', 'user', 3, '2026-04-11 19:09:59'),
('a6e3ddba-5cf9-4a83-91e2-7baf301f6afa', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku merasa overthiking hari ini', 'Aku masih di sini nemenin kamu.', 'user', 0, '2026-04-17 12:34:20'),
('a8add8c1-ea15-4534-8e77-30d5a95da284', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku gak kuat hidup', 'Kamu tidak sendirian, dan ada banyak orang yang ingin membantu kamu. Saya sangat saranin kamu segera bicara sama psikolog profesional lewat tombol di bawah ya, mereka bisa bantu kamu lebih jauh dan membantu kamu menemukan cara untuk menghadapi perasaanmu ini.', 'user', 3, '2026-04-11 19:08:05'),
('a9e397cf-319f-4a6d-99b6-d3ccff77cbc2', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku takut gagal', 'Kurang percaya diri bisa membuat kamu merasa takut gagal, tapi kamu tidak sendirian dalam perasaan ini. Coba deh berbicara dengan teman atau keluarga tentang perasaanmu, mungkin mereka bisa membantu kamu merasa lebih stabil.', 'user', 1, '2026-04-11 18:46:46'),
('ab0239b0-ceed-4b96-9055-4f3bb58bd843', '28176c9f-4762-4846-a555-040b7b75a45c', 'saya bingung hari ini', 'Lagi bingung banget ya hari ini...', 'user', 1, '2026-04-11 18:25:01'),
('ab1d02ad-c88e-4d8d-90cd-ce90496f700e', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku capek', 'Kamu sedang merasa capek. Saya ingin kamu tahu bahwa kamu boleh memberikan waktu untuk diri sendiri untuk istirahat dan relaksasi. Mungkin kamu bisa mencoba tidur lebih siang, berjalan-jalan di luar, atau melakukan kegiatan yang kamu sukai tapi tidak terlalu melelahkan. Saya juga ingin kamu tahu bahwa kamu tidak perlu menghadapi semua masalah sendirian. Jika kamu membutuhkan bantuan, kamu bisa mereferensikan diri sendiri ke psikolog profesional untuk mendapatkan dukungan dan saran.', 'user', 1, '2026-04-11 19:41:39'),
('abac8659-bb22-48ad-98bf-d6b82ef2196d', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo ', 'Halo lagi! Kamu masih ingin ngobrol tentang sesuatu atau hanya ingin ngobrol santai? Aku di sini untuk mendengarkan dan menemani.', 'user', 0, '2026-04-11 17:44:45'),
('abcd4b54-3427-4e51-a307-18332d09736d', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'tidak saya sangat capek', 'Kamu sangat capek ya? Pasti sudah beberapa hari atau bahkan beberapa minggu kamu merasa seperti itu. Saya bisa bayangkan betapa beratnya kamu harus menghadapi hari-hari dengan perasaan seperti itu. Apakah kamu sudah mencoba melakukan beberapa hal untuk mengurangi stres dan kelelahan, seperti olahraga ringan, latihan pernapasan, atau mencoba untuk tidur yang lebih teratur? Atau apakah kamu merasa sudah tidak bisa menghadapinya sendiri dan mungkin perlu bantuan dari psikolog untuk membantu kamu menemukan strategi yang tepat untuk mengatasi kelelahan dan stres ini?', 'user', 1, '2026-04-11 16:57:09'),
('ad175d22-f398-4c46-93ce-857e996654fb', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak lagi mikir banyak hal', 'Kamu tidak sendirian dalam berpikir banyak hal, banyak orang memiliki pikiran yang kompleks dan bergejolak. Saya ingin kamu tahu bahwa kamu bisa berhenti berpikir tentang segala sesuatu, dan fokus pada satu hal pada satu waktu. Cobalah untuk menarik napas dalam-dalam, perhatikan perasaanmu di dalam tubuh, dan biarkan diri kamu merasa lebih santai. Segera bicara sama psikolog profesional lewat tombol di bawah ya, mereka bisa membantu kamu menemukan cara untuk mengelola pikiranmu dan membuat kamu merasa lebih baik.', 'user', 3, '2026-04-11 19:09:15'),
('ad5c7a34-1801-4cdd-874e-fb4496c4b224', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Halo! Senang sekali kamu kembali lagi. Sepertinya, kita sudah pernah membicarakan tentang overthinking dan bagaimana itu memengaruhi kamu. Apakah ada perkembangan baru atau apa yang ingin kamu bicarakan hari ini?', 'user', 0, '2026-04-11 16:45:59'),
('ae81d593-0909-4610-84e9-d7b1c3dcc4e9', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku capek banget, aku sendirian, aku ingin menyerah, aku gak kuat', 'Kamu merasa sangat lelah dan sendirian, dan perasaan ingin menyerah itu sangat kuat. Saya ingin kamu tahu bahwa kamu tidak sendirian dan bahwa perasaan itu bisa diatasi. Saya ingin kamu mencoba mencari bantuan dari orang-orang yang kamu percayai, seperti keluarga atau teman, agar kamu bisa memiliki dukungan dan mendapat bantuan yang kamu butuhkan. Jika perlu, kamu juga bisa mencari bantuan dari psikolog untuk membantu kamu mengatasi perasaan itu.', 'user', 3, '2026-04-11 19:44:27'),
('aeea373e-a417-4884-8958-3959e1ba997c', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku bingung hari ini', 'Bingung memang bikin pikiran jadi bingung-bingung juga...', 'user', 1, '2026-04-11 18:45:39'),
('b01b12ed-6af1-44c3-a166-ef5ca77b7cde', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'kayaknya aku gak berguna', 'Aku dengerin kok, ceritain aja pelan-pelan ya apa yang kamu rasain.', 'user', 0, '2026-04-17 16:14:52');
INSERT INTO `chat_messages` (`id`, `user_id`, `message`, `response`, `sender`, `emotion_level`, `created_at`) VALUES
('b12e1c6e-785f-4610-8fd2-39f6f86e0803', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'boleh', 'Saya bisa membantu kamu menemukan psikolog yang tepat untuk kamu. Namun, sebelum itu, saya ingin tahu bahwa kamu sudah siap untuk mengambil langkah ini dan bahwa kamu memiliki harapan apa dari sesi terapi ini. Mungkin kamu ingin mengurangi stres dan kelelahanmu, atau mungkin kamu ingin memahami lebih baik tentang kondisi emosionalmu.\n\nSaya ingin sarankan kamu untuk mencari psikolog yang memiliki spesialisasi dalam mengatasi stres dan kelelahan, atau yang memiliki pengalaman dalam membantu orang yang mengalami perasaan seperti kamu. Mereka dapat membantu kamu mengidentifikasi penyebab stres dan kelelahanmu, serta memberikan kamu strategi dan teknik untuk mengatasi gejala-gejala tersebut.\n\nKamu bisa mencari psikolog di rumah sakit, klinik, atau praktek pribadi. Beberapa psikolog juga menawarkan konsultasi online, sehingga kamu bisa melakukan sesi terapi dari rumah. Pastikan kamu untuk memilih psikolog yang memiliki lisensi dan pengalaman yang cukup.\n\nApakah kamu ingin saya membantu kamu mencari psikolog yang tepat untuk kamu, atau kamu memiliki pertanyaan lain tentang proses terapi ini?', 'user', 0, '2026-04-11 16:59:53'),
('b4df4553-da83-486d-b1af-4417abdce476', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Kamu masih di sini, ya... Aku tetap di sini untuk mendengarkan dan menemani kamu. Apakah kamu merasa ada sesuatu yang ingin kamu bicarakan atau bagikan, atau mungkin kamu hanya ingin memiliki seseorang untuk berbicara dengan? Aku di sini untuk mendengarkan.', 'user', 0, '2026-04-11 18:16:08'),
('b5754903-0136-4802-abce-6dee1904fe71', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku gak kuat lagi', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 0, '2026-04-11 18:35:31'),
('b5bbce09-3aa5-4648-8818-34e8e0f80804', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'boleh', 'Saya bisa membantu kamu menemukan psikolog yang tepat untuk kamu. Namun, sebelum itu, saya ingin kamu tahu bahwa saya di sini untuk mendukungmu, dan saya akan terus berada di sini untuk mendengarkan dan membantu kamu. Mungkin kita bisa mulai dengan mencari psikolog yang memiliki spesialisasi dalam mengatasi stres dan kelelahan, atau yang memiliki pengalaman dalam membantu orang yang mengalami perasaan seperti kamu. Saya bisa memberikan kamu beberapa informasi tentang cara menemukan psikolog yang tepat, atau kita bisa membahas tentang apa yang kamu harapkan dari sesi terapi. Apakah kamu ingin saya memberikan kamu beberapa saran tentang cara menemukan psikolog yang tepat untuk kamu?', 'user', 0, '2026-04-11 16:58:29'),
('bbc6c762-3614-40fd-a9d4-6be00f845701', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Halo! Senang bisa berbicara denganmu lagi. Apakah kamu masih merasa sendirian atau ada sesuatu yang lain yang ingin kamu bicarakan? Aku di sini untuk mendengarkan dan menemani kamu.', 'user', 0, '2026-04-11 17:57:08'),
('bc622ca2-7d26-41e4-9344-64448bebc0ad', '28176c9f-4762-4846-a555-040b7b75a45c', 'tapi aku bingung ', 'Jangan khawatir, itu wajar! Merasa bingung bisa membuat kita merasa tidak memiliki arah yang jelas. Apakah kamu merasa bahwa overthinking yang kamu alami sebelumnya masih memengaruhi pikiranmu, atau ada sesuatu yang baru yang membuat kamu merasa bingung? Mungkin kita bisa mencoba untuk memecahnya menjadi bagian-bagian yang lebih kecil, sehingga lebih mudah untuk ditangani. Apa yang kamu rasa paling membingungkan saat ini?', 'user', 0, '2026-04-11 16:47:10'),
('bc72ca89-56ce-48e3-a951-c13f77d04677', '28176c9f-4762-4846-a555-040b7b75a45c', 'lagi capek banget ini', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-16 12:42:28'),
('bdbb995e-bcc4-452f-ab45-b54f5b8a4170', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak ngeresa gagal terus akhir akhir ini', 'Aku paham, rasa gagal dan kegagalan bisa sangat menyulitkan. Apa yang kamu rasakan saat gagal, ada yang membuat kamu merasa sangat berat?', 'user', 1, '2026-04-17 15:40:35'),
('be5ab165-84d6-48f1-9eed-ae6b7c3c4464', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku pengen nyerah aja', 'Rasa ingin menyerah itu bukanlah kelemahan, tapi tanda bahwa kamu perlu istirahat dan perbaruan. Mungkin kamu butuh sedikit waktu untuk diri sendiri, untuk melepaskan beban dan memulihkan energi.', 'user', 0, '2026-04-17 15:21:52'),
('bf6aa05d-7c68-4f5a-9934-f1f9cd1ae37f', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku overthinking akhir akhir ini', 'Ketika kamu merasa overthinking, kamu bisa mencoba menulis jurnal untuk mengalihkan pikiranmu. Tuliskan apa yang sedang kamu pikirkan dan biarkan semuanya keluar dari kepalamu. Setelah itu, kamu bisa mencoba untuk melepaskannya dengan membaca atau mengingatnya nanti saja, bukan sekarang. Saya akan mencoba mencarikan bantuan profesional untukmu.', 'user', 3, '2026-04-11 19:24:20'),
('c0a7d174-c7d0-4ee0-a4a2-5090b633826f', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku mau menyerah', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 0, '2026-04-11 18:35:56'),
('c0ca8453-d0dd-4bc1-98dd-7f7e63750272', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku makin capek', 'Kamu sedang mengalami kelelahan emosional yang sangat kuat. Saya ingin kamu tahu bahwa kamu membutuhkan waktu dan tempat untuk beristirahat dan menenangkan diri. Mungkin kamu bisa mencoba teknik grounding seperti fokus pada napas kamu, perasaan kaki kamu yang menyentuh tanah, atau suara-suara di sekitar kamu. Ini dapat membantu kamu merasa lebih stabil dan tenang. Saya akan mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan cara untuk menghadapi kelelahan emosional ini.', 'user', 3, '2026-04-11 19:25:24'),
('c12084a1-f648-4950-aa25-d6a323c94c26', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku bingung', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 1, '2026-04-11 18:34:55'),
('c1f17176-416f-412e-9a93-e678e4b9d309', '28176c9f-4762-4846-a555-040b7b75a45c', 'lagi capek', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-16 12:43:07'),
('c4aa40ee-76bd-48f9-8d2c-d79bdd57a39b', '28176c9f-4762-4846-a555-040b7b75a45c', 'capek banget', 'Kedengarannya kamu sudah sangat lelah ya... Apakah itu karena kamu merasa terlalu banyak beban atau stres akhir-akhir ini? Atau mungkin ada sesuatu yang lain yang membuat kamu merasa lelah?', 'user', 1, '2026-04-11 18:02:47'),
('c695e040-24c4-48d6-afaf-0861996801f5', '28176c9f-4762-4846-a555-040b7b75a45c', 'kayak aku engggak berguna', 'Rasa tidak berguna bisa sangat menyakitkan, tapi kamu tidak sendirian. Banyak orang pernah merasakan hal seperti itu. Apakah kamu bisa cerita apa yang membuat kamu merasa seperti itu?', 'user', 0, '2026-04-17 15:20:53'),
('c6c7d0c6-7ab2-4f45-8e83-bcdeab31b0dd', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku lagi capek aja sih hari ini', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-17 15:07:07'),
('c8da2db3-bec2-4c09-a4f0-dd00019cc6de', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak bingung dan aku stress banget', 'Saya tahu kamu sedang mengalami hal yang sulit dan membuat kamu merasa bingung dan stres. Coba deh ambil beberapa menit untuk melakukan kegiatan yang kamu sukai, seperti mendengarkan musik atau berjalan-jalan di luar ruangan.', 'user', 2, '2026-04-11 18:47:33'),
('cbc1901f-3911-498f-bc8d-7bdfe29e9461', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku jadi susah fokus kerja', 'Kamu tidak sendirian, banyak orang mengalami hal yang sama. Apakah kamu bisa cerita tentang apa yang terlihat seperti menyulitkan kamu fokus kerja?', 'user', 0, '2026-04-17 15:19:52'),
('cd41c215-d239-42af-bb9a-5e0b20cc93cd', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'iya', 'Perubahan besar bisa sangat mengganggu dan membuat kamu merasa tidak stabil. Pasti berat ya harus menghadapi semua itu sendirian. Apakah kamu merasa lebih nyaman jika berbicara tentang perubahan itu, atau lebih suka mencari cara untuk mengatasi overthinking yang kamu alami?', 'user', 0, '2026-04-11 16:53:48'),
('ce71e1ee-6cc9-486a-a7f0-87649c1e8e40', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Aku masih di sini nemenin kamu, apa yang terjadi hari ini?', 'user', 0, '2026-04-17 12:40:14'),
('cea0d7b5-6438-49c3-a00d-de658e271ed1', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'ak stress kerja', 'Kamu merasa stres karena kerja. Saya ingin kamu tahu bahwa perasaan itu sangat normal dan banyak orang mengalami hal yang sama. Kamu mungkin merasa terlalu banyak beban dan tidak bisa mengelola semuanya dengan baik. Saya ingin kamu tahu bahwa kamu bisa mencoba teknik grounding sederhana seperti berjalan kaki atau melakukan aktivitas fisik ringan untuk membantu mengurangi stres. Saya juga ingin kamu tahu bahwa kamu memiliki hak untuk mengambil jeda dan mengevaluasi prioritas kerja kamu, agar kamu bisa lebih fokus dan efisien.', 'user', 3, '2026-04-11 19:42:33'),
('ced432f8-4fc6-48d8-968f-7c5a27bdec97', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthinking', 'Kedengarannya kamu lagi sedang mencari tahu tentang overthinking. Overthinking adalah kebiasaan berpikir berlebihan tentang sesuatu, sehingga membuat kamu merasa tidak nyaman, gelisah, atau bahkan depresi. Wajar kok kalau kamu merasa seperti itu, tapi sekarang aku rasa kamu perlu bicara sama psikolog profesional untuk membantu kamu mengatasinya. Mereka bisa membantu kamu mengenal gejala overthinking dan memberikan strategi untuk menghentikannya, seperti yang kamu baca di artikel \'Overthinking dan Cara Menghentikannya\'. Saya sarankan kamu booking psikolog sekarang juga untuk mendapatkan bantuan yang tepat.', 'user', 3, '2026-04-17 15:56:38'),
('cef628e8-2e1f-43e6-95e4-d22ac44a5d61', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'iya', 'Sangat bagus! Kamu sudah membuat langkah pertama untuk mengatasi overthinking dan meningkatkan kesadaran akan diri sendiri. Ingat, ini bukan berarti kamu tidak akan merasa stres atau cemas lagi, tapi kamu telah menemukan salah satu cara untuk mengatasi itu. Jika kamu merasa perlu berbicara lebih lanjut atau memiliki pertanyaan lain, jangan ragu untuk berbagi. Kamu tidak sendirian, dan ada orang yang peduli dengan perasaanmu. Bagaimana kalau kita bicara lagi nanti untuk memantau kemajuanmu?', 'user', 0, '2026-04-11 16:55:26'),
('cf854b9f-2e57-4566-a012-f7998af0222e', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku capek banget tapi bingung kenapa', 'Lagi bingung banget ya, kamu capek tapi nggak tahu penyebabnya, kayaknya perlu istirahat yang cukup dan mungkin perlu evaluasi lagi tentang pola hidup sehari-hari, bisa jadi stres atau kelelahan emosi yang membuat kamu merasa capek.', 'user', 1, '2026-04-11 18:33:20'),
('d26ba99f-3a5a-4b15-ad7c-48bd861908b3', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthinking', 'Overthinking adalah kebiasaan berpikir berlebihan tentang sesuatu, sehingga membuat kamu merasa tidak nyaman atau gelisah. Wajar kok kalau kamu merasa seperti itu, tapi kamu bisa baca artikel \'Overthinking dan Cara Menghentikannya\' untuk info lebih lengkap.', 'user', 0, '2026-04-17 16:08:02'),
('d3c10d03-f160-4125-af35-83c79a8bfc97', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'Apakah tersedia layanan offline?', 'Kamu sedang mencari layanan offline ya? Saya paham bahwa kamu mungkin ingin memiliki pertemuan langsung dengan psikolog untuk mendapatkan bantuan yang lebih personalize.\n\nYa, layanan offline tersedia di beberapa kota besar di Indonesia. Kamu bisa mencari psikolog yang memiliki praktek pribadi atau bekerja di rumah sakit/klinik yang menawarkan layanan konsultasi psikologi.\n\nSaya bisa membantu kamu menemukan beberapa pilihan layanan offline yang tersedia di daerah kamu. Namun, perlu diingat bahwa beberapa psikolog mungkin memiliki jadwal yang terbatas atau memerlukan janji temu sebelumnya.\n\nApakah kamu ingin saya membantu kamu mencari beberapa pilihan layanan offline yang tersedia di daerah kamu?', 'user', 0, '2026-04-11 17:04:46'),
('d4ad87b9-2ba3-4fbf-afeb-709b2486f25b', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku susah fokus kerja', 'Wajar kok kalau kamu merasa susah fokus kerja... Banyak orang mengalami hal serupa, terutama saat terasa terbebani dengan tugas yang banyak.', 'user', 0, '2026-04-17 16:14:05'),
('d69b08e1-915d-47f7-95a7-1b75865171c8', '28176c9f-4762-4846-a555-040b7b75a45c', 'Aku sering overthinking akhir-akhir ini', 'Jadi, overthinking itu seperti pikiran yang tidak bisa berhenti, ya? Sepertinya, kamu sedang mengalami hal yang cukup umum, tapi tidak perlu khawatir. Aku ingin tahu, apa yang kamu pikirkan saat overthinking itu? Apakah itu tentang sesuatu yang spesifik atau lebih tentang kekhawatiran umum?', 'user', 2, '2026-04-10 19:34:36'),
('d78381cb-fb84-46e5-a1f1-ec27e09f9130', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthingking', 'Aku dengerin kamu, kamu nggak sendirian. Aku sangat menyarankan kamu bicara sama psikolog profesional ya.', 'user', 3, '2026-04-17 15:53:29'),
('d937c039-ae51-493b-8c66-cae64d6cf743', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku cemas terus', 'Saya tahu bahwa cemas dapat membuat kamu merasa tidak nyaman. Mungkin sekarang adalah waktu yang tepat untuk kamu mencari saran dari psikolog atau ahli kesehatan mental profesional untuk membantu kamu mengatasi cemas dan menemukan cara untuk mengelolanya.', 'user', 2, '2026-04-11 18:48:14'),
('d976afb8-e0b0-4911-83e4-334ab2d757f6', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'halo', 'Halo! Senang bisa ngobrol dengan kamu. Gimana kabarmu hari ini?', 'user', 0, '2026-04-11 16:50:28'),
('d9ffc3f1-13d8-4215-8e44-e1d25f9cb8e7', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku merasa gagal terus akhir akhir ini', 'Aku bisa merasakan betapa sulitnya merasa gagal terus-menerus, seperti ada beban yang tertinggal di dalam. Apakah kamu bisa cerita apa yang membuat kamu merasa gagal ini?', 'user', 1, '2026-04-17 15:20:20'),
('dbf0e1ec-f7fd-40e8-ba82-3f1ea1617181', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku jadi susah tidur', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 0, '2026-04-11 18:34:21'),
('dc860052-a0c2-403f-b012-107033795c47', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku strees, tapi aku masih bisa menjalani aktivitas', 'Kamu merasa stres, tapi masih bisa menjalani aktivitas sehari-hari ya? Saya paham bahwa stres bisa mempengaruhi perasaan dan tubuh, tapi kamu masih bisa mengatasi dan melanjutkan aktivitas.\n\nCoba ceritakan, apa yang membuat kamu merasa stres? Apakah ada tekanan dari pekerjaan, hubungan, atau masalah lainnya? Saya di sini untuk mendengarkan dan membantu kamu memahami perasaanmu.\n\nMungkin kita bisa mencari cara untuk mengelola stres tersebut, seperti dengan teknik relaksasi atau manajemen waktu. Atau mungkin kita bisa membicarakan tentang bagaimana kamu bisa memprioritaskan diri sendiri dan mengambil waktu untuk istirahat dan relaksasi. Apa yang kamu pikir?', 'user', 0, '2026-04-11 17:17:33'),
('dd35aaf2-0591-4496-bd6b-ecf8dd205ef0', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku overthinking terus', 'Aku di sini mendengarkanmu. Boleh ceritakan lebih lanjut apa yang kamu rasakan?', 'user', 1, '2026-04-17 16:11:34'),
('def3c19f-5b47-432a-a428-d22fb71a1df2', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku stress karena kerjaan', 'Keliatannya kamu lagi merasa tertekan banget karena pekerjaan, ya... Coba deh istirahat sejenak dan atur ritme kerjamu biar nggak terlalu berat, mungkin bisa bantu mengurangi stres.', 'user', 2, '2026-04-11 18:27:14'),
('df23fb16-3ab8-43c3-a851-ae776279255a', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku overthinking akhir akhir ini', 'Overthinking memang bisa membuat kita merasa terjebak dalam pikiran sendiri. Sepertinya, kamu sudah menyadari bahwa overthinking ini sedang mengganggu pikiranmu. Mau coba teknik sederhana untuk menghentikan pikiran berputar-putar itu? Kita bisa coba focus pada napas, misalnya. Tarik napas dalam, tahan sebentar, kemudian hembuskan perlahan. Sambil melakukan itu, coba perhatikan apa yang kamu rasakan di sekitar kamu, seperti suara, aroma, atau apa yang kamu lihat. Ini bisa membantu kamu kembali ke saat ini dan mengurangi pikiran berlebihan. Bagaimana, mau mencoba?', 'user', 2, '2026-04-10 19:33:17'),
('e09e3f0b-7e7a-476f-8a2e-947a6ef97324', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'tidak', 'Kamu merasa tidak ada orang terdekat yang bisa kamu percaya ya? Itu bisa membuatmu merasa sangat sendirian dan tidak memiliki tempat untuk berbagi perasaanmu. Saya di sini untuk mendengarkan dan mendukungmu, dan saya ingin kamu tahu bahwa kamu tidak sendirian. Mungkin berbicara dengan psikolog bisa menjadi pilihan yang tepat untuk kamu, karena mereka dapat membantu kamu menemukan cara untuk mengatasi stres dan kelelahanmu, serta memberikan dukungan emosional yang kamu butuhkan. Apakah kamu ingin saya membantu kamu menemukan psikolog yang tepat untuk kamu, atau ada hal lain yang kamu ingin bicarakan tentang perasaanmu ini?', 'user', 0, '2026-04-11 16:58:11'),
('e5ffac3e-86d3-4f40-b15f-78322b914b38', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthinking', 'Aku dengerin kamu, kamu nggak sendirian. Aku sangat menyarankan kamu bicara sama psikolog profesional ya.', 'user', 3, '2026-04-17 15:53:45'),
('e83723c4-eeb4-44e8-bb13-0d38802e6703', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku lagi capek ', 'Lagi lelah ya...', 'user', 1, '2026-04-11 18:44:36'),
('eca0fff6-6e82-4e7d-89a2-d5786b9d9a0b', '28176c9f-4762-4846-a555-040b7b75a45c', 'jadi susah fokus kerja', 'Aku dengerin kamu, boleh ceritain lebih lanjut apa yang lagi kamu pikirin?', 'user', 0, '2026-04-17 15:08:35'),
('f110406e-2405-4a39-aa21-163222c6ce97', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'apa itu overthinking?', 'Kedengarannya kamu lagi sedang mencari tahu tentang overthinking. Overthinking adalah kebiasaan berpikir berlebihan tentang sesuatu, sehingga membuat kamu merasa tidak nyaman atau gelisah.', 'user', 0, '2026-04-17 16:10:31'),
('f48cc353-7f79-4f84-ae6d-f76747124466', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'aku gak kuat hidup', 'Kamu merasa tidak kuat hidup ini. Saya ingin kamu tahu bahwa perasaan itu sangat valid dan kamu boleh mengakuiinya. Kamu tidak sendirian dalam perasaan itu. Banyak orang pernah mengalami kelelahan dan keputusasaan. Saya ingin kamu tahu bahwa kamu layak mendapatkan bantuan dan dukungan. Saya mereferensikanmu ke psikolog profesional yang dapat membantu kamu menemukan cara untuk mengelola stres, meningkatkan kekuatan, dan menemukan kembali tujuan hidupmu.', 'user', 0, '2026-04-11 19:42:06'),
('f537dd83-9995-4cad-908d-3ac6bb610a52', '28176c9f-4762-4846-a555-040b7b75a45c', 'apa itu overthingking', 'Aku dengerin kamu, kamu nggak sendirian. Aku sangat menyarankan kamu bicara sama psikolog profesional ya.', 'user', 3, '2026-04-17 15:43:16'),
('f5e9d1f1-7a4d-4139-8adc-0e430a5ff42d', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku agak bingung hari ini', 'Astri, kamu agak bingung hari ini, ya? Mungkin ada sesuatu yang terjadi dan membuat kamu merasa tidak pasti. Aku di sini untuk mendengarkan dan membantu jika bisa. Apakah kamu ingin berbagi apa yang membuat kamu bingung, atau kamu hanya ingin ngobrol santai untuk mengalihkan pikiran?', 'user', 0, '2026-04-11 17:45:16'),
('f6285cf0-f9ff-4995-8a65-8565efb6ef74', '28176c9f-4762-4846-a555-040b7b75a45c', 'Aku cuma agak bingung hari ini', 'Jangan khawatir, aku ada di sini untuk mendengarkan. Kadang memang kita butuh waktu untuk memproses beberapa hal dan merenungkan apa yang terjadi. Apa yang membuat kamu merasa bingung hari ini?', 'user', 0, '2026-04-10 19:22:06'),
('f73b3ab0-a091-4d36-8f53-4f7ea0440af3', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku udah capek hari ini', 'Wajar kok kalau kamu merasa capek, hari ini bisa kamu istirahat dulu ya?', 'user', 1, '2026-04-17 15:41:08'),
('f860bf7f-2f89-46fe-b25e-6d43ee0f8e97', '28176c9f-4762-4846-a555-040b7b75a45c', 'halo', 'Kamu masih di sini, ya...', 'user', 0, '2026-04-11 18:24:54'),
('f9cb5f11-c638-46c0-9630-8f3030f7c4ec', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku takut gagal', 'Lagi takut banget gagal, ya... Ini emang berat banget buat kamu, tapi kamu nggak sendirian kok. Kayaknya bakal ngebantu banget kalau kamu ngobrol sama profesional, mereka bisa bantu kamu mengatasi rasa takut akan kegagalan dan menemukan strategi yang tepat untuk menghadapinya.', 'user', 1, '2026-04-11 18:27:27'),
('f9d4e82f-3082-4154-9a29-74ded6b14d66', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'aku takut gagal', 'Takut gagal bisa menjadi perasaan yang sangat berat dan mengganggu, ya? Saya paham bahwa kamu merasa takut gagal dan itu membuat kamu merasa tidak nyaman.\n\nCoba kita lihat bersama, apa yang membuat kamu takut gagal? Apakah ada sesuatu yang spesifik yang membuat kamu merasa seperti itu? Mungkin kita bisa menemukan cara untuk mengatasi rasa takut gagal itu.\n\nKamu tahu, memiliki rasa takut gagal tidak berarti kamu akan gagal. Justru, dengan mengakui dan mengatasi rasa takut itu, kamu bisa menjadi lebih kuat dan percaya diri.\n\nMungkin kita bisa membicarakan tentang bagaimana kamu bisa mengembangkan rasa percaya diri dan mengatasi rasa takut gagal. Atau, jika kamu merasa perlu, kita bisa membicarakan tentang kemungkinan konsultasi dengan psikolog yang bisa membantu kamu memahami kondisi emosionalmu secara objektif dan mendapatkan strategi penanganan yang tepat.\n\nApakah kamu ingin berbicara lebih lanjut tentang rasa takut gagal itu? Saya di sini untuk mendengarkan dan membantu kamu.', 'user', 1, '2026-04-11 17:19:48'),
('fc6bf176-8ed2-4673-882c-1502369ff541', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'halo', 'Halo lagi! Saya siap untuk mendengarkan dan membantu kamu. Apakah kamu ingin melanjutkan pembicaraan kita sebelumnya atau memulai sesuatu yang baru? Saya di sini untuk kamu. Jika kamu butuh bantuan, aku akan bantu kamu menemukan psikolog yang bisa mendampingi kamu, supaya kamu tidak harus menghadapi ini sendirian.', 'user', 3, '2026-04-11 17:28:32'),
('fd133d2c-d589-4e74-b1d3-6545330c52e9', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'halo', 'Halo lagi! Saya masih di sini untuk mendengarkan dan membantu kamu. Sepertinya kamu mungkin sedang merasa sedikit bingung atau tidak tahu harus berbuat apa. Jangan khawatir, saya di sini untuk mendengarkan dan membantu kamu. Apakah kamu ingin berbicara tentang apa yang terjadi atau hanya ingin berbicara tentang apa saja? Atau mungkin kamu butuh bantuan dari psikolog, aku bisa bantu kamu menemukan yang tepat.', 'user', 3, '2026-04-11 17:28:42'),
('fe234594-e951-4583-8f52-255b4bca29fd', '28176c9f-4762-4846-a555-040b7b75a45c', 'ak stress banget', 'Aku tetap di sini untuk kamu, kamu boleh lanjut cerita pelan-pelan.', 'user', 2, '2026-04-11 18:35:07'),
('fe2b2c30-2320-443c-a016-71e236e7e6f4', '28176c9f-4762-4846-a555-040b7b75a45c', 'aku lagi overthinking akhir akhir ini', 'Astri, kamu lagi overthinking akhir-akhir ini, ya? Itu bisa membuat kamu merasa sangat terjebak dalam pikiranmu sendiri. Coba tarik napas pelan sebentar, dan biarkan pikiranmu sedikit tenang dulu. Mungkin, kamu bisa coba untuk fokus pada apa yang ada di sekitarmu, seperti suara, bau, atau apa yang kamu lihat. Ini bisa membantu kamu untuk kembali ke saat ini dan mengurangi overthinking.', 'user', 2, '2026-04-11 18:02:17'),
('ff1bf185-370d-44ae-8b2a-fe6f5d212ab5', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'kenapa saya overthinking itu bisa muncul?', 'Overthinking bisa muncul karena banyak alasan, tapi sering kali karena kamu mencoba mengontrol atau memahami sesuatu yang terjadi di hidupmu. Mungkin kamu merasa tidak pasti tentang sesuatu atau merasa tertekan oleh harapan orang lain. Apakah ada sesuatu yang spesifik yang membuat kamu merasa seperti itu? Atau mungkin kamu baru saja mengalami perubahan besar di hidupmu?', 'user', 2, '2026-04-11 16:53:25');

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
('01cb7887-c97e-4000-a680-72862a1936ba', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-10 18:11:15'),
('031835cd-ef4a-4d93-b0e8-65c7f5b6c344', NULL, NULL, 1, 1, '2026-04-10 08:40:18'),
('03c5eb13-dcc7-41a9-96e7-b6ae8410c79f', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-10 07:46:34'),
('0671170c-0fd9-474f-8275-e768a96f2341', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 11, 3, '2026-04-11 19:44:27'),
('0818bbeb-ecb8-4179-805f-5adfe22bf6f5', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 18:09:18'),
('08dbd120-1809-46e9-b462-45c162acd535', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0.3, 1, '2026-04-17 16:14:39'),
('0970999a-7638-4b99-b780-2b227bcb1294', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 17:13:42'),
('0a9a21ee-1725-4db9-9418-0addca9856b1', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:21:52'),
('0af14d70-4aea-4eed-bf94-f26b60e8c73a', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 12, 3, '2026-04-10 09:00:42'),
('0b25a5c2-15be-429a-94a4-1824df5746c7', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:17:58'),
('0b9c0bad-45d2-431e-969c-ad35930d50b4', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:21:11'),
('0f687bdf-815a-442e-8374-f11c85cb00f5', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 07:32:41'),
('0f783fbe-d7e3-4172-851a-ab07b4157dae', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-16 12:42:28'),
('10aafcb6-67a2-4ef3-a783-6781ad393f48', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-03-26 13:36:36'),
('142a9837-945d-4868-8464-bee4739e7fdd', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-03-26 13:36:30'),
('17da6d63-4236-40e2-aca6-c665db8eeccf', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:01:42'),
('1c088cb5-078d-4ddb-8b76-2d838460c3ea', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:02:47'),
('1e9f7f4d-55b5-4fb9-ba49-313323260571', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0.3, 1, '2026-04-17 15:09:02'),
('20fcb5b6-56db-427d-a936-4d4e8e5301fc', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:41:08'),
('24367c47-fa33-4167-a716-9b2f1b66213d', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 4, 2, '2026-04-11 19:24:50'),
('2661f2d4-ec36-4e46-bb11-450b8ca8c36c', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:19:14'),
('29078a41-3091-4526-a92d-adc2f667857b', NULL, NULL, 8, 2, '2026-04-10 08:43:02'),
('2b0c6039-926e-4012-ba6b-bc9bfb1aafdd', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 10, 3, '2026-04-11 18:25:47'),
('2b6b1e6d-aff3-4852-8f0f-9209b84b284c', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-03-26 13:36:50'),
('2bb2d895-a33d-4887-b7b5-81ea006ffbb3', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:42:31'),
('2c0b9c52-7fb1-4933-99f7-6ff9c31caecd', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:20:52'),
('2d0a8acc-a781-4e5f-a807-b3b1335261b7', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 3, '2026-04-11 17:28:17'),
('2f7aa26d-de94-4fc6-80bf-cafb9bd97424', NULL, NULL, 4, 2, '2026-04-10 08:45:04'),
('3086bf91-5655-4f91-9e89-f736c8331a0f', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:22:04'),
('30fae533-dc41-4ed8-b9cb-4d1a20945eee', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:06:06'),
('333bc96b-79b4-4414-b466-7849c7df8e51', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 1, 1, '2026-04-11 16:57:09'),
('344a42c9-47ab-4ae9-9c5a-209c043367ea', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 19:26:42'),
('3475c710-6f9f-478a-84bf-696e5d8c1a7a', NULL, NULL, 24, 3, '2026-04-10 09:12:38'),
('3673e2fa-9db0-4c9d-b7b7-6f636058451e', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:25:34'),
('38cab2c4-c0b8-4402-9219-d187ada01388', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:34:33'),
('3a0a7833-14cb-4b75-ab37-12524abd7f73', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 2, 3, '2026-04-17 15:53:26'),
('3e087d3f-5bb9-4cb7-b2fd-290cf5e8f705', NULL, NULL, 24, 3, '2026-04-10 08:43:04'),
('407a54f2-fecf-4388-9eba-fd4abe69460e', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 19:09:59'),
('445b1cbb-380a-4de4-bc86-18699a0b72e4', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 1, 1, '2026-04-11 19:41:39'),
('45ec56e7-8456-4542-9b2c-f7ddf83fcfbe', NULL, NULL, 1, 1, '2026-04-10 09:12:35'),
('46708c04-10c8-428d-9cec-d370aac96b71', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:40:51'),
('46e4f43e-61e2-4876-b4a1-d82e56954cfb', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 12:45:10'),
('4993612e-d083-422c-804c-8015426ef4ed', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 0, '2026-04-17 16:14:51'),
('4ef1f233-50f8-4b32-bf0a-626e6cf56de1', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 1, 1, '2026-04-11 19:25:24'),
('4f61f2c6-edec-4a75-99e6-027924d2ba85', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-03-26 13:44:02'),
('520ad6bc-324d-440c-aae6-13e5274e4271', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-10 18:10:29'),
('52541b70-b536-4197-b6c0-961e9c6f33cc', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0.3, 1, '2026-04-17 15:40:33'),
('52c9edb4-645f-465a-bd60-8fb173a04ee5', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-16 12:43:07'),
('53ad07d3-9b59-415f-a143-5891e84f5a6e', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-10 08:13:51'),
('56697fdd-2e23-4669-8ffc-2d771d3015be', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:43:40'),
('58c400ec-277f-4674-9813-e895281a9351', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:33:20'),
('5a352231-daa0-4392-9352-051861d7561c', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 08:15:44'),
('5d62a7be-c994-4a1b-a281-01a7bc8d77f8', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 1, 1, '2026-04-11 19:41:47'),
('5e0dfdd3-4ab6-4a52-aa0f-34f15e4c923b', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 16:39:46'),
('6042110d-ae7e-4f2f-9bfa-e31ba53bc2de', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 1, 1, '2026-04-11 19:40:49'),
('61210d3e-99ac-4d5e-a12d-d9c84be35dd7', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:19:34'),
('615edc98-abcf-49e6-85e4-76ba4343ff45', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 10, 3, '2026-04-10 17:14:40'),
('63adbd90-a888-4522-81c2-ffd28a7cad44', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:19:51'),
('656a8d85-a989-48fd-8b6c-98b1fd9a085b', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 07:45:39'),
('671f8cf9-9b37-4217-a505-6b170404ac14', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 15, 4, '2026-04-17 15:41:22'),
('677d383b-5b88-4958-bca7-1292b28d25d0', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:22:25'),
('67a68c23-c693-4ad1-917c-3d60ff5a4307', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:08:07'),
('693c910a-4385-482e-9ed9-89f187a87352', NULL, NULL, 4, 2, '2026-04-10 09:23:14'),
('6a31dbf3-687f-4a7f-a971-d17d9cf60918', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 3, '2026-04-17 15:43:14'),
('6beb782c-31b5-405b-9388-2e2f7f5bea0d', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 16:46:47'),
('6d10577c-27fa-4bc1-9479-cec13af717aa', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 18:31:11'),
('6d2a58ea-6593-47f2-b4d5-a0b59675987b', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 4, 2, '2026-04-11 19:42:33'),
('6e6930b5-98f3-4c54-ac3a-a5546e25fe75', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 17:45:59'),
('6f3a95dd-8405-4262-b178-e3008e34a3ad', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 2, 1, '2026-04-17 16:12:11'),
('70a91298-53e1-4b79-a13b-214fc9ea46c7', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 10, 3, '2026-04-11 18:22:19'),
('70df45f2-5f60-477e-b14c-79dd36b98f68', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 4, 2, '2026-04-11 19:43:01'),
('70fe0284-8540-4dd1-9fc1-56072ec22815', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 4, 2, '2026-04-11 16:53:25'),
('71369650-4b54-44c3-9dca-4345c4a637b6', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 10, 4, '2026-03-26 13:37:09'),
('71b9afdf-b7ae-4db2-b93e-b78850a238d3', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:35:07'),
('71e4767b-b374-4e75-8b86-38471e2869b4', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:19:56'),
('7376cbc1-a541-410b-8a95-4a9402a566f4', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 08:04:42'),
('741359d6-d7a7-406b-a65e-baa471a1c49f', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0.3, 1, '2026-04-17 12:46:28'),
('74763a15-826c-420d-930c-ef26f0cb4506', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 16:47:37'),
('75948681-733e-43c0-a861-572e178ac299', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-10 08:59:25'),
('7607057d-60c7-4caf-a28e-24c0b9bcd700', NULL, NULL, 24, 3, '2026-04-10 08:41:07'),
('76a43f4b-a9cf-4ed3-aca0-207244496457', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 07:32:34'),
('778fc44d-8dc2-4e99-8086-a8addd4dfd6e', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 4, 3, '2026-04-17 15:50:56'),
('77e12607-bb9a-407e-9adc-5c728ac5c802', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:03:51'),
('77eb0861-af3a-482f-bd4e-8843e6ac4d22', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:22:39'),
('7986555c-2562-49a6-8ca3-49b09a07f86a', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:44:46'),
('7c345550-dd31-4697-8ff0-3abb525d98f6', NULL, NULL, 4, 2, '2026-04-10 09:12:37'),
('7c79e128-b2d3-4f19-a342-abeec2d08df7', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 5, 0, '2026-04-17 15:58:46'),
('7ceb4a15-a2ff-41da-9286-ab306ffd3645', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 5, 2, '2026-04-10 16:08:05'),
('7d50b14a-093a-46e8-9970-e9a54257583f', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 07:15:01'),
('7db87a47-f43c-4d9e-b6a5-252612f274ef', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-03-26 13:43:41'),
('7e67f24c-b8c2-47fd-b35d-313484586ccc', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:07:40'),
('7e833ec1-b71b-4350-b737-d768dcdde5f8', NULL, NULL, 8, 2, '2026-04-10 08:41:06'),
('7edd31b7-c46e-4c68-a27d-73694aed1a98', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 12:32:25'),
('7f32aaaa-6bff-4692-946c-a4245a84a409', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 5, 2, '2026-04-10 15:44:14'),
('81dd6c6e-5c36-47a0-89fd-78e05e9a089c', NULL, NULL, 4, 2, '2026-04-10 09:17:12'),
('8208cccf-6343-4a89-bcc1-bc86903da53c', NULL, NULL, 1, 1, '2026-04-10 08:43:02'),
('821e8704-49cd-45b5-bc8a-de36131048aa', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 12, 3, '2026-04-10 13:28:39'),
('82b59bd3-e285-4fb8-898b-0eb24c45bb0b', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 12:40:13'),
('84a58862-8804-4365-9324-1fab39ad0627', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:38:00'),
('8864b0b5-dd8a-4f0b-b57f-2581d15be060', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:45:39'),
('88f477a6-8500-4940-b0e9-96f94cb2b896', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:46:32'),
('8c494d6f-4aa1-49ee-8371-eeff6b814b00', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 12:34:18'),
('8ccb7737-9e31-4baf-a21a-f9b8412c17f3', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 3, '2026-04-11 17:29:42'),
('9081a6f0-aaba-4175-b1c3-fcbbc499d07f', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:01:50'),
('90af4823-2fa0-4209-a751-ca0e8407151a', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 4, 3, '2026-04-17 15:44:44'),
('90b1bd7d-ea20-49bf-a871-54777ddc1fbd', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 0, '2026-04-18 05:21:16'),
('917d19af-699d-4063-b403-db779bfe426d', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 2, 2, '2026-03-07 22:05:18'),
('924d57f2-e66a-4b78-981f-7a2b4b2b5b53', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 4, 2, '2026-04-11 16:51:03'),
('92e51e27-6e09-4cf9-9d38-86e993724bb1', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 4, 2, '2026-04-11 19:41:11'),
('9354ab5d-5cf7-4ba7-8578-f18c3a7e9f2b', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 18:28:44'),
('9622dd35-32d5-422e-9a8f-e219a697b875', NULL, NULL, 8, 2, '2026-04-10 08:57:46'),
('9664e991-c833-4153-add6-50d8a7fbb251', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:39:47'),
('9686ab03-1e8a-44e2-86da-9688060791b0', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:34:06'),
('977a357d-99f8-42b7-bfc7-aea8b23bb126', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 08:04:15'),
('9790a3fd-b25e-40f1-8767-70eba0ead554', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:27:14'),
('986ee93d-515b-49f0-8842-42dc219647eb', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 0, 0, '2026-04-11 19:23:27'),
('9b8096cb-b40d-4975-bcd3-97c5773058e9', NULL, NULL, 24, 3, '2026-04-10 08:40:19'),
('9d8892d0-191d-4ac3-8c9f-f7afea2d2e67', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:25:21'),
('9da92b90-36d9-4494-9205-255ed3e792a0', NULL, NULL, 1, 1, '2026-04-10 08:39:29'),
('9e5cd50f-ce40-47b8-9228-0e635140e74d', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 3, '2026-04-11 17:28:32'),
('a19e7a73-2ad2-473f-bcf1-1e7768bdefeb', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 12:45:44'),
('a203eff6-c292-4f71-8db9-9d6faf7d49e4', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 3, 0, '2026-04-17 16:10:31'),
('a290e0d9-50ee-45d1-adb6-ff0a023a5f54', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:48:14'),
('a4856bb5-5517-45a6-a906-6e7e92eac8fc', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 1, 1, '2026-04-11 19:41:23'),
('a5d4b476-f221-4a16-bdbe-ce364cefa01e', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-11 19:21:28'),
('a842e574-112c-46d3-a983-c5c852cf7554', NULL, NULL, 24, 3, '2026-04-10 08:57:48'),
('a8a028b1-7143-45a6-8b6a-29fc0c5945bb', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 1, 1, '2026-04-11 19:43:42'),
('a95d9809-4cf8-46d1-a1bf-e084b54e65c8', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:07:05'),
('a970f6ac-0f13-4911-9db7-2a223b204d16', NULL, NULL, 8, 3, '2026-04-10 09:17:13'),
('aa2a9a53-84a4-4ca3-a37a-0e15ff2fdffa', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 08:14:29'),
('aa522963-65ee-413a-b645-51ea14586cc4', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 3, '2026-04-11 17:30:03'),
('adfc083d-8e64-42fe-93e6-a6d9cdb9118e', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 3, 3, '2026-04-17 15:43:33'),
('b2199f28-6c2f-4e2f-910d-9f681cf71218', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:34:55'),
('b2f4f65d-112d-46a5-b3e6-9af213a85694', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 08:08:38'),
('b6e541a0-10e9-45e1-8a93-902ae4d9e2ed', NULL, NULL, 8, 3, '2026-04-10 08:40:43'),
('b6e88493-ad98-45d1-99a7-4d3873d03192', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:27:27'),
('bb43a8c4-6574-46df-bfb4-6116f6908ac1', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-16 12:42:13'),
('bc7c7084-c627-432d-bee6-5c7895bb860c', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 2, 1, '2026-04-17 16:11:32'),
('bd494299-5bda-4b03-9fab-3f4007a7fafa', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:25:01'),
('c0a79901-58d2-4099-b282-cd06bf40f331', NULL, NULL, 4, 2, '2026-04-10 09:16:39'),
('c18668ff-380f-40c2-831a-2f17408ff31f', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 22:17:52'),
('c3a1df77-a992-4f2d-9f20-d42b75f8fdd9', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:45:52'),
('c4b69df6-780b-4b1b-a0ff-bd76a68956a8', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 2, 1, '2026-04-18 05:21:47'),
('c5e82f54-8dde-445f-aaf4-fe6c507fe935', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-10 08:03:20'),
('c6fe233b-7697-471d-a870-ea7d263d06e7', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:46:46'),
('c88b7752-af04-4234-9a51-69059b738b13', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 12, 3, '2026-04-10 13:17:23'),
('c8b40c97-7249-4986-8432-80d0ec3cb7c9', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0.3, 1, '2026-04-17 15:20:20'),
('c950bd5d-298c-41a0-8114-94bfde7b2843', NULL, NULL, 1, 1, '2026-04-10 08:57:46'),
('ca459c19-3b94-43bd-9e87-962d2618a303', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 10, 3, '2026-04-11 17:18:30'),
('cc6fe639-914f-4d3f-808d-a030feaed624', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 4, 0, '2026-04-17 16:07:59'),
('ccf18a66-a833-4c49-a741-bccb6e9d83a2', NULL, NULL, 8, 2, '2026-04-10 09:16:40'),
('cef54f7a-6661-43e0-8376-1cc26520fca3', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:47:33'),
('d1ae167e-865f-401f-8d07-203655c68e6f', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 0, '2026-04-11 19:22:13'),
('d69c902f-de64-43ea-89aa-eef9a120dc35', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 19:33:16'),
('d7d5e3de-82ee-4590-89d0-fdd63a66ae61', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 11, 3, '2026-04-17 15:42:53'),
('d8a9a629-ae46-4ccf-81e0-b6209f73dd2a', NULL, NULL, 24, 3, '2026-04-10 08:39:29'),
('d8e02187-b8ee-464d-a0a6-f148556db826', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 0, '2026-04-17 16:11:17'),
('dba95184-7923-41b4-91bb-aa961e38b482', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 4, 2, '2026-04-11 17:19:34'),
('dbcf0ba1-36ec-4b3f-bb4c-fc365b86adc0', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 1, 1, '2026-04-11 19:41:58'),
('df8a89e8-955b-4eaf-8e52-aaaaa4d9808d', 'bea54af3-10b1-4473-afcc-1f5fdbd76da0', NULL, 4, 2, '2026-04-11 19:24:20'),
('e0baf87f-1f0c-4e69-a1dd-3badcb8f384d', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:02:17'),
('e20e7570-a612-4fed-910b-131763fd70fc', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-17 15:18:20'),
('e26c4219-5f97-41dd-88e1-51c8d2fa1ae2', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:44:36'),
('e31257fe-dd57-4501-9484-f9cbd18e811a', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 5, 3, '2026-04-17 15:53:43'),
('e781e001-66c6-4a13-a4a1-dbba0bf01d7f', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 5, 3, '2026-04-17 15:56:37'),
('ee501988-926b-46ca-8f92-11ed33f9c74c', NULL, NULL, 8, 3, '2026-04-10 09:22:43'),
('eecfefc0-4446-49c5-89df-656e90fb79ae', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 1, 1, '2026-04-11 17:19:48'),
('f04013e8-034b-4362-8111-c573cab07788', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', NULL, 0, 0, '2026-03-07 21:42:44'),
('f13c221a-02db-4ff2-8cde-ddceb8ab0171', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 8, 3, '2026-04-10 12:43:34'),
('f2ec4cd9-c626-4453-8b1d-ca0f51b7a080', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-10 19:34:36'),
('f36b1bb3-5efd-4433-8d46-442df8a2dc56', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 1, 1, '2026-04-11 18:19:26'),
('f401b905-b280-4a83-848d-91f77883262c', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 3, '2026-04-11 17:28:42'),
('f48ad9dd-5338-45cd-b49e-ea2b482dd5b6', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 12:56:18'),
('f835de46-3071-41d7-8790-4225ce63f14a', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 4, 2, '2026-04-11 18:35:19'),
('f9cf5df5-047a-40b2-ba4a-a4060e906447', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 2, 1, '2026-04-16 12:42:52'),
('fa43560c-aa44-4783-9470-837456122c35', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-16 12:43:53'),
('fb69efce-185e-429b-8875-55a2ca108295', '8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', NULL, 0, 0, '2026-04-17 16:14:04'),
('ff7b51f9-04fa-4b4f-b463-28b92321f4db', '28176c9f-4762-4846-a555-040b7b75a45c', NULL, 0, 0, '2026-04-17 15:08:33');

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
('a28e6abd-761d-4ab3-9667-7f7657fca6a3', '003bb45f-fbb3-4c56-a0c6-3b5e213ee365'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', '40af753a-8a44-4c89-9fb8-66151178105f'),
('a28e6abd-761d-4ab3-9667-7f7657fca6a3', '40af753a-8a44-4c89-9fb8-66151178105f'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', '5018f377-0105-4ee7-89df-185f2f2ac44f'),
('a28e6abd-761d-4ab3-9667-7f7657fca6a3', '5018f377-0105-4ee7-89df-185f2f2ac44f'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', '9078237b-7b56-417e-bf80-585059f4bc89'),
('a28e6abd-761d-4ab3-9667-7f7657fca6a3', '9078237b-7b56-417e-bf80-585059f4bc89'),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'fb65b825-5205-4173-b4b8-a97dc053995a'),
('a28e6abd-761d-4ab3-9667-7f7657fca6a3', 'fb65b825-5205-4173-b4b8-a97dc053995a');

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
('4791b9f9-7e5a-44f3-816e-332ce5455d25', 'a28e6abd-761d-4ab3-9667-7f7657fca6a3', 'Senin', NULL, '09:00:00', '17:00:00', 1, '2026-04-10 07:43:41'),
('a9aa8da5-150f-41f3-982c-213ce3b61460', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Rabu', NULL, '08:00:00', '20:00:00', 1, '2026-02-25 00:10:26'),
('b29d3745-690a-449c-bfc0-96d226717f77', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Kamis', NULL, '08:00:00', '20:00:00', 1, '2026-02-25 00:12:39'),
('babe5f64-6930-4e85-845c-89ba8ad691e3', '4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'Senin', NULL, '08:00:00', '20:00:00', 1, '2026-03-07 20:14:51'),
('ea21a971-8233-411d-b0e9-a5c2f1012d0a', 'a28e6abd-761d-4ab3-9667-7f7657fca6a3', 'Senin', NULL, '09:00:00', '17:00:00', 1, '2026-04-10 07:43:40'),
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
('28176c9f-4762-4846-a555-040b7b75a45c', 'astri', 'astri', 'astri@gmail.com', '', '$2b$12$fz7IndXyrVSf8hP/2BJMzOQ6A03.wNE/Ic153KGVWV50U8unb3myW', NULL, 'user', '28176c9f-4762-4846-a555-040b7b75a45c_IMG_4759.jpg', '2026-03-26 13:36:11', 'normal_chat', NULL, NULL, 1),
('4b56e0e4-5b79-4035-84e5-72f45866a8d2', 'psikolog123', 'Jovanka Sabila Pertiwi', 'psikolog@cpi.com', '+6281274791842', '$2b$12$DIba3HXYie8Vk6mh3wl6neb5O1aucqml9gQGdV/IBxkc.G6M8JSUe', NULL, 'psikolog', NULL, '2026-02-19 19:30:35', 'normal_chat', 'Psikologi Klinis dan Asesmen Psikologis', 'Jovanka Sabila Pertiwi adalah seorang psikolog profesional yang berpengalaman dalam bidang kajian psikologi dan pengembangan individu. Ia memiliki komitmen tinggi dalam membantu klien memahami potensi diri, mengelola emosi, serta meningkatkan kualitas hidup melalui pendekatan yang empatik dan berbasis ilmiah. Selain aktif dalam layanan konseling dan asesmen psikologis, ia juga terlibat dalam kegiatan edukasi dan sosialisasi kesehatan mental kepada masyarakat. Dengan pendekatan yang komunikatif dan solutif, Jovanka berupaya memberikan layanan terbaik bagi setiap individu yang ditanganinya.', 1),
('8722e5fb-ad45-4fe9-80d4-e75b82b53ed1', 'juna', 'juna', 'juna@gmail.com', '', '$2b$12$jAlzrzhNcFTug.tT3D1zDe1CkpXKY/OsS20tERqsTgzJYKYGX3lBG', NULL, 'user', NULL, '2026-04-11 16:48:50', 'booking_offered', NULL, NULL, 1),
('9bf9e2c0-982c-4048-9bff-9dd6b3e62b16', 'anugrahhputraa', 'Anugrah Putra AF', 'anugrahputraaf@gmail.com', '', NULL, '106627917265639327480', 'user', '9bf9e2c0-982c-4048-9bff-9dd6b3e62b16_WhatsApp_Image_2026-03-02_at_10.11.48.jpg', '2026-03-07 20:11:09', 'normal_chat', NULL, NULL, 1),
('a28e6abd-761d-4ab3-9667-7f7657fca6a3', 'kakja', 'kakja', 'anugrahputra270@gmail.com', '02857845', '$2b$12$m6Cc6davEziy3gmJ70ILE.KZi.EsxL1M6fI6ljFtyJ1bTNnqADyaW', NULL, 'psikolog', NULL, '2026-04-10 07:41:53', 'normal_chat', 'aklak', 'alkllja', 1),
('b44d29a3-9d21-4912-a0a3-191f31f1cb41', 'admin123', 'System Admin', 'admin@cpi.com', NULL, '$2b$12$Pjcxsj0c48W8VqfEDz1vqOzNw7R0sJCS3DXeitBZ.BJkUNze5eJjm', NULL, 'admin', NULL, '2026-02-19 19:30:35', 'normal_chat', NULL, NULL, 1),
('bea54af3-10b1-4473-afcc-1f5fdbd76da0', 'afgan', 'afgan', 'afgan@gmail.com', '', '$2b$12$Es.NHPDav0FbcTqDbDO36.QE7A/s8WTlxjuOFHpFZnUz9ongxEFfm', NULL, 'user', NULL, '2026-04-11 19:23:02', 'booking_offered', NULL, NULL, 1);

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
-- Indexes for table `chat_messages`
--
ALTER TABLE `chat_messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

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
-- Constraints for table `chat_messages`
--
ALTER TABLE `chat_messages`
  ADD CONSTRAINT `chat_messages_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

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

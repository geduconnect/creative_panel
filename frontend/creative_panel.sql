-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 24, 2025 at 08:18 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `creative_panel`
--

-- --------------------------------------------------------

--
-- Table structure for table `cro_creatives`
--

CREATE TABLE `cro_creatives` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `igc_code` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `contact` varchar(255) DEFAULT NULL,
  `university` varchar(255) DEFAULT NULL,
  `course` varchar(255) DEFAULT NULL,
  `format` varchar(100) DEFAULT NULL,
  `headline` text DEFAULT NULL,
  `primary_text` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `creative_url` varchar(500) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `deleted` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cro_creatives`
--

INSERT INTO `cro_creatives` (`id`, `user_id`, `igc_code`, `name`, `address`, `contact`, `university`, `course`, `format`, `headline`, `primary_text`, `description`, `creative_url`, `created_at`, `deleted`) VALUES
(13, 2, '6005', 'wqfwefw', 'lfeureutye', '78978798978', '', '', '', 'wqfwefw', 'wqfwefw lfeureutye 78978798978', NULL, 'http://localhost:5000/generated/wqfwefw_1764009157518.png', '2025-11-24 18:32:38', 0),
(14, 2, '6552', 'fwefwef', 'eww74rfwer36ur', '546789788', '', '', '', 'fwefwef', 'fwefwef eww74rfwer36ur 546789788', NULL, 'http://localhost:5000/generated/fwefwef_1764009158658.png', '2025-11-24 18:32:39', 0),
(15, 2, '6580', 'wefewwefw', 'weyr4763487efwge', '546877878', '', '', '', 'wefewwefw', 'wefewwefw weyr4763487efwge 546877878', NULL, 'http://localhost:5000/generated/wefewwefw_1764009159318.png', '2025-11-24 18:32:39', 0),
(16, 2, '6608', 'fewr23', 'wefwer723dscfskjfe', '898797979', '', '', '', 'fewr23', 'fewr23 wefwer723dscfskjfe 898797979', NULL, 'http://localhost:5000/generated/fewr23_1764009160011.png', '2025-11-24 18:32:40', 0),
(17, 2, '6636', 'wefwef', 'ewfjweurt3r7\\dnscfher', '7887964978', '', '', '', 'wefwef', 'wefwef ewfjweurt3r7\\dnscfher 7887964978', NULL, 'http://localhost:5000/generated/wefwef_1764009160663.png', '2025-11-24 18:32:41', 0),
(18, 2, '6664', 'wefwef', 'ewiw94t34', '987979797', '', '', '', 'wefwef', 'wefwef ewiw94t34 987979797', NULL, 'http://localhost:5000/generated/wefwef_1764009161352.png', '2025-11-24 18:32:42', 0),
(19, 2, '6005', 'wqfwefw', 'lfeureutye', '78978798978', '', '', '', 'wqfwefw', 'wqfwefw lfeureutye 78978798978', NULL, 'http://localhost:5000/generated/wqfwefw_1764011105917.png', '2025-11-24 19:05:07', 0),
(20, 2, '6552', 'fwefwef', 'eww74rfwer36ur', '546789788', '', '', '', 'fwefwef', 'fwefwef eww74rfwer36ur 546789788', NULL, 'http://localhost:5000/generated/fwefwef_1764011107702.png', '2025-11-24 19:05:09', 0),
(21, 2, '6580', 'wefewwefw', 'weyr4763487efwge', '546877878', '', '', '', 'wefewwefw', 'wefewwefw weyr4763487efwge 546877878', NULL, 'http://localhost:5000/generated/wefewwefw_1764011109675.png', '2025-11-24 19:05:11', 0),
(22, 2, '6608', 'fewr23', 'wefwer723dscfskjfe', '898797979', '', '', '', 'fewr23', 'fewr23 wefwer723dscfskjfe 898797979', NULL, 'http://localhost:5000/generated/fewr23_1764011111503.png', '2025-11-24 19:05:13', 0),
(23, 2, '6636', 'wefwef', 'ewfjweurt3r7\\dnscfher', '7887964978', '', '', '', 'wefwef', 'wefwef ewfjweurt3r7\\dnscfher 7887964978', NULL, 'http://localhost:5000/generated/wefwef_1764011113312.png', '2025-11-24 19:05:15', 0),
(24, 2, '6664', 'wefwef', 'ewiw94t34', '987979797', '', '', '', 'wefwef', 'wefwef ewiw94t34 987979797', NULL, 'http://localhost:5000/generated/wefwef_1764011115198.png', '2025-11-24 19:05:16', 0);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','cro') NOT NULL DEFAULT 'cro',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'Admin User', 'admin@example.com', '$2b$10$REsTEiLUjbUXj5DJVcbXhOQ.a5X4Lh5ZtmP1TuVyPA96aczw6w/DC', 'admin', '2025-11-24 13:15:45'),
(2, 'CRO User', 'cro@example.com', '$2b$10$QnEpey4I0kPdGyEGllISv.uh941ZZSDFqXjApBDDOrSD4E72/f8ky', 'cro', '2025-11-24 13:15:45'),
(3, 'Farhan Arshad', 'farhan.geduconnect@gmail.com', '$2b$10$tl/3IVz68UKPZN6PVzsT0er0kqSc1rNVUXIz6GVPVLVbc.60kjCvi', 'cro', '2025-11-24 16:04:16');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cro_creatives`
--
ALTER TABLE `cro_creatives`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cro_creatives`
--
ALTER TABLE `cro_creatives`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

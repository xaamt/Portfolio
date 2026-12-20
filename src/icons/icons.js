import { addIcon } from '@iconify/react/offline';

// Shared
import readMoreLoop from '@iconify-icons/svg-spinners/3-dots-bounce';
import timesPlain from '@iconify-icons/la/times';

// Header
import sunRising from '@iconify-icons/line-md/sun-rising-twotone-loop';
import moonRising from '@iconify-icons/line-md/moon-rising-alt-twotone-loop';
import flagForFlagUnitedStates from '@iconify-icons/twemoji/flag-for-flag-united-states';
import flagForFlagUnitedIran from '@iconify-icons/twemoji/flag-for-flag-iran';

// About
import dotnetIcon from "@iconify-icons/devicon/dotnetcore";
import sqlIcon from '@iconify-icons/devicon/microsoftsqlserver';
import reactIcon from '@iconify-icons/devicon/react';
import yellowCircle from '@iconify-icons/twemoji/yellow-circle';
import redCircle from '@iconify-icons/twemoji/red-circle';
import greenCircle from '@iconify-icons/twemoji/green-circle';
import behance from '@iconify-icons/devicon-plain/behance';
import linkedin from '@iconify-icons/devicon-plain/linkedin';
import instagram from '@iconify-icons/simple-icons/instagram';
import twitter from '@iconify-icons/simple-icons/x';
import facebook from '@iconify-icons/devicon-plain/facebook';
import downloadingLoop from '@iconify-icons/line-md/downloading-loop';

// Skills
import rabbitmqPlain from '@iconify-icons/simple-icons/rabbitmq';
import reactPlain from '@iconify-icons/simple-icons/react';
import dotnetcorePlain from '@iconify-icons/devicon-plain/dotnetcore';
import dotnetPlain from '@iconify-icons/devicon-plain/dot-net';
import csharpPlain from '@iconify-icons/devicon-plain/csharp';
import microsoftsqlserverPlain from '@iconify-icons/devicon-plain/microsoftsqlserver';
import oraclePlain from '@iconify-icons/simple-icons/oracle';
import dockerPlain from '@iconify-icons/devicon-plain/docker';
import javascriptPlain from '@iconify-icons/devicon-plain/javascript';
import apachekafkaPlain from '@iconify-icons/simple-icons/apachekafka';
import elasticsearchPlain from '@iconify-icons/devicon-plain/elasticsearch';
import illustratorPlain from '@iconify-icons/devicon-plain/illustrator';
import photoshopPlain from '@iconify-icons/devicon-plain/photoshop';

// Projects
import bootstrapPlain from '@iconify-icons/simple-icons/bootstrap';
import hangfirePlain from '@iconify-icons/simple-icons/devbox';
import vitePlain from '@iconify-icons/simple-icons/vite';
import reduxPlain from '@iconify-icons/simple-icons/redux';
import firebasePlain from '@iconify-icons/devicon-plain/firebase';
import dapperPlain from '@iconify-icons/simple-icons/dapr';
import jwtPlain from '@iconify-icons/devicon-plain/jwt';
import wordpressPlain from '@iconify-icons/devicon-plain/wordpress';
import dreamweaverPlain from '@iconify-icons/devicon-plain/dreamweaver';
import joomlaPlain from '@iconify-icons/la/joomla';
import flashPlain from '@iconify-icons/simple-icons/lightning';

// Experience
import cplusplusPlain from '@iconify-icons/simple-icons/cplusplus';
import powershellPlain from '@iconify-icons/simple-icons/powershell';
import visualbasicPlain from '@iconify-icons/simple-icons/visualbasic';
import hourglass from '@iconify-icons/la/hourglass-start';
import codePlain from '@iconify-icons/la/code';

// Footer
import github from '@iconify-icons/simple-icons/github';
import linkedinPlain from '@iconify-icons/simple-icons/linkedin';
import telegram from '@iconify-icons/simple-icons/telegram';
import gmail from '@iconify-icons/simple-icons/gmail';
import stackoverflow from '@iconify-icons/simple-icons/stackoverflow';
import phone from '@iconify-icons/la/phone-volume-solid';
import externalLink from '@iconify-icons/la/external-link-alt';
import pdfSolid from '@iconify-icons/fa-solid/file-pdf';


const icons = {
    'readMore-Loop': readMoreLoop,
    'times-plain': timesPlain,

    'flagForFlagUnitedStates': flagForFlagUnitedStates,
    'flagForFlagUnitedIran': flagForFlagUnitedIran,
    'sun-rising': sunRising,
    'moon-rising': moonRising,
    'downloading-loop': downloadingLoop,

    'dotnetIcon': dotnetIcon,
    'sqlIcon': sqlIcon,
    'reactIcon': reactIcon,
    'yellowCircle': yellowCircle,
    'redCircle': redCircle,
    'greenCircle': greenCircle,
    'instagram': instagram,
    'linkedin': linkedin,
    'behance': behance,
    'twitter': twitter,
    'facebook': facebook,
    'externalLink': externalLink,

    'rabbitmq-plain': rabbitmqPlain,
    'react-plain': reactPlain,
    'dotnetcore-plain': dotnetcorePlain,
    'dotnet-plain': dotnetPlain,
    'csharp-plain': csharpPlain,
    'microsoftsqlserver-plain': microsoftsqlserverPlain,
    'oracle-plain': oraclePlain,
    'docker-plain': dockerPlain,
    'javascript-plain': javascriptPlain,
    'kafka-plain': apachekafkaPlain,
    'elasticsearch-plain': elasticsearchPlain,
    'illustrator-plain': illustratorPlain,
    'photoshop-plain': photoshopPlain,
    'bootstrap-plain': bootstrapPlain,
    'cplusplus-plain': cplusplusPlain,
    'powershell-plain': powershellPlain,
    'visualbasic-plain': visualbasicPlain,
    'hangfire-plain': hangfirePlain,
    'vite-plain': vitePlain,
    'redux-plain': reduxPlain,
    'firebase-plain': firebasePlain,
    'dapper-plain': dapperPlain,
    'code-plain': codePlain,
    'jwt-plain': jwtPlain,

    'wordpress-plain': wordpressPlain,
    'dreamweaver-plain': dreamweaverPlain,
    'joomla-plain': joomlaPlain,
    'flash-plain': flashPlain,

    'github-plain': github,
    'linkedin-plain': linkedinPlain,
    'gmail-plain': gmail,
    'telegram-plain': telegram,
    'stackoverflow-plain': stackoverflow,
    'phone-plain': phone,
    'hourglass-plain': hourglass,
    'pdf-solid': pdfSolid,
};

Object.entries(icons).forEach(([name, data]) => addIcon(name, data));
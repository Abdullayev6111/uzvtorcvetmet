import { useState } from "react";
import {
    Group,
    Text,
    Anchor,
    Divider,
    Image,
    Box,
    Button,
    Collapse,
} from "@mantine/core";
import {
    IconMail,
    IconPhone,
    IconSearch,
    IconBrandTelegram,
    IconBrandFacebook,
    IconBrandInstagram,
    IconBrandYoutube,
    IconSitemap,
    IconEyeglass,
    IconDeviceMobile,
    IconChevronDown,
    IconBrandX,
} from "@tabler/icons-react";
import LanguageSelect from "../SelectLanguage.jsx";
import logo from "../../assets/images/logo.svg";
import styles from "./Header.module.css";

function Header() {
    const [opened, setOpened] = useState(null);

    const toggleMenu = (menu) => {
        setOpened(opened === menu ? null : menu);
    };

    return (
        <section className="container">
            <div className={styles.header}>
                <div className={styles.headerTop}>
                    <div className={styles.leftTop}>
                        <LanguageSelect />
                        <Group
                            spacing="md"
                            style={{
                                backgroundColor: "#fffef3",
                                padding: "8px 20px",
                                borderBottom: "1px solid #e9e7d4",
                            }}
                        >
                            <Group spacing={6}>
                                <IconSitemap size={18} color="#d4af37" />
                                <Text size="sm" fw={500} color="#0b1b35">
                                    Карта сайта
                                </Text>
                            </Group>

                            <Divider orientation="vertical" color="#e9e7d4" />

                            <Group spacing={10}>
                                <IconEyeglass size={20} color="#d4af37" />
                                <IconDeviceMobile size={20} color="#d4af37" />
                            </Group>
                        </Group>
                    </div>
                    <div className={styles.rightTop}>
                        <Text size="18" c="dimmed">
                            Социальные сети:
                        </Text>
                        <Group gap={8}>
                            <IconBrandTelegram size={16} color={"#CD2315"} />
                            <IconBrandFacebook size={16} color={"#CD2315"} />
                            <IconBrandInstagram size={16} color={"#CD2315"} />
                            <IconBrandYoutube size={16} color={"#CD2315"} />
                            <IconBrandX size={16} color={"#CD2315"} />
                        </Group>
                    </div>
                </div>

                <div className={styles.headerContent}>
                    <div className={styles.logoSection}>
                        <Image src={logo} alt="logo" h={60} w={65} />
                        <Box>
                            <Text fw={700} size="lg">
                                УЗВТОРЦВЕТМЕТ
                            </Text>
                            <Text size="s" c="dimmed">
                                акционерное общество <br /> с иностранными
                                инвестициями
                            </Text>
                        </Box>
                    </div>
                    <div className={styles.contacts}>
                        <div className={styles.contactItem}>
                            <IconMail size={16} />
                            <Anchor
                                href="mailto:info@uzvtcvetmet.uz"
                                style={{ color: "black" }}
                            >
                                info@uzvtcvetmet.uz
                            </Anchor>
                        </div>
                        <div className={styles.contactItem}>
                            <IconPhone size={16} />
                            <Text size="sm">+998 99 444-08-50</Text>
                        </div>
                        <Button h={52} w={166} color={"#CD2315"} radius={12}>
                            Задать вопрос
                        </Button>
                    </div>
                </div>

                <div className={styles.headerBottom}>
                    <div className={styles.nav}>
                        <Anchor onClick={() => toggleMenu("onas")}>
                            О нас <IconChevronDown size={14} />
                        </Anchor>
                        <Anchor onClick={() => toggleMenu("predpriyatiya")}>
                            Предприятиям <IconChevronDown size={14} />
                        </Anchor>
                        <Anchor onClick={() => toggleMenu("interaktiv")}>
                            Интерактив <IconChevronDown size={14} />
                        </Anchor>
                        <Anchor onClick={() => toggleMenu("korruptsiya")}>
                            Противодействие коррупции{" "}
                            <IconChevronDown size={14} />
                        </Anchor>
                        <Anchor onClick={() => toggleMenu("novosti")}>
                            Новости <IconChevronDown size={14} />
                        </Anchor>
                        <Anchor href="#">Контакты</Anchor>
                    </div>
                    <IconSearch size={18} />
                </div>

                <Collapse in={opened === "onas"} className={styles.dropdown}>
                    <div className={styles.dropdownSection}>
                        <Text className={styles.dropdownTitle}>О нас</Text>
                        <div className={styles.dropdownBox}>
                            <Anchor>Общая информация</Anchor>
                            <Anchor>Структура</Anchor>
                            <Anchor>Руководство</Anchor>
                            <Anchor>Производство</Anchor>
                            <Anchor>Инвестиционный потенциал</Anchor>
                            <Anchor>Нормативно-правовые документы</Anchor>
                            <Anchor>Аналитика и статистика</Anchor>
                            <Anchor>Галерея</Anchor>
                            <Anchor>Система менеджмента качества</Anchor>
                        </div>
                    </div>
                </Collapse>

                <Collapse
                    in={opened === "predpriyatiya"}
                    className={styles.dropdown}
                >
                    <div className={styles.dropdownSection}>
                        <Text className={styles.dropdownTitle}>
                            Предприятиям
                        </Text>
                        <div className={styles.dropdownBox}>
                            <Anchor>Наша продукция</Anchor>
                            <Anchor>Наши услуги</Anchor>
                            <Anchor>Сотрудничество</Anchor>
                        </div>
                    </div>
                </Collapse>

                <Collapse
                    in={opened === "interaktiv"}
                    className={styles.dropdown}
                >
                    <div className={styles.dropdownSection}>
                        <Text className={styles.dropdownTitle}>Интерактив</Text>
                        <div className={styles.dropdownBox}>
                            <Anchor>Вакансии</Anchor>
                            <Anchor>Открытые данные</Anchor>
                        </div>
                    </div>
                </Collapse>

                <Collapse
                    in={opened === "korruptsiya"}
                    className={styles.dropdown}
                >
                    <div className={styles.dropdownSection}>
                        <Text className={styles.dropdownTitle}>
                            Противодействие коррупции
                        </Text>
                        <div className={styles.dropdownBox}>
                            <Anchor>Локальные нормативные документы</Anchor>
                            <Anchor>Анонимный антикоррупционный опрос</Anchor>
                            <Anchor>Отчёты</Anchor>
                        </div>
                    </div>
                </Collapse>

                <Collapse in={opened === "novosti"} className={styles.dropdown}>
                    <div className={styles.dropdownSection}>
                        <Text className={styles.dropdownTitle}>Новости</Text>
                        <div className={styles.dropdownBox}>
                            <Anchor>Всемирные</Anchor>
                            <Anchor>Новости завода</Anchor>
                        </div>
                    </div>
                </Collapse>
            </div>
        </section>
    );
}

export default Header;

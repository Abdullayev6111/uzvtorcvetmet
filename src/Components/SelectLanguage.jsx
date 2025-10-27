import { Select, Group, Text } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";
import { forwardRef } from "react";

const SelectItem = forwardRef(({ value, ...others }, ref) => {
    const flags = {
        ru: "https://flagcdn.com/w20/ru.png",
        en: "https://flagcdn.com/w20/gb.png",
        uz: "https://flagcdn.com/w20/uz.png",
    };

    const labels = {
        ru: "Русский",
        en: "English",
        uz: "Oʻzbekcha",
    };

    return (
        <div
            ref={ref}
            {...others}
            style={{
                padding: "8px 12px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
            }}
        >
            <img
                src={flags[value]}
                alt={value}
                width={20}
                height={14}
                style={{ borderRadius: 3 }}
            />
            <span>{labels[value]}</span>
        </div>
    );
});
SelectItem.displayName = "SelectItem";

const SelectValue = ({ value }) => {
    const flags = {
        ru: "https://flagcdn.com/w20/ru.png",
        en: "https://flagcdn.com/w20/gb.png",
        uz: "https://flagcdn.com/w20/uz.png",
    };

    const labels = {
        ru: "Русский",
        en: "English",
        uz: "Oʻzbekcha",
    };

    return (
        <Group gap={8} align="center">
            <img
                src={flags[value]}
                alt={value}
                width={20}
                height={14}
                style={{ borderRadius: 3 }}
            />
            <Text size="sm" truncate>
                {labels[value]}
            </Text>
        </Group>
    );
};

const data = [
    { value: "ru", label: "Русский" },
    { value: "en", label: "English" },
    { value: "uz", label: "Oʻzbekcha" },
];

export default function SelectLanguage() {
    return (
        <Select
            data={data}
            defaultValue="ru"
            itemComponent={SelectItem}
            valueComponent={SelectValue}
            rightSection={<IconChevronDown size="1rem" />}
            withinPortal={false}
            styles={{
                input: {
                    fontWeight: 500,
                    width: 160,
                    backgroundColor: "transparent",
                    border: "none",
                    paddingRight: 30,
                },
                dropdown: {
                    borderRadius: 8,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                },
            }}
        />
    );
}

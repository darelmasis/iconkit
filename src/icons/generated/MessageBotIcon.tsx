import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageBotIconLight as MessageBotIconLightClassic, MessageBotIconRegular as MessageBotIconRegularClassic, MessageBotIconSolid as MessageBotIconSolidClassic, MessageBotIconThin as MessageBotIconThinClassic } from "../static/classic/m.js";
import { MessageBotIconDefault as MessageBotIconDefaultDuotone, MessageBotIconLight as MessageBotIconLightDuotone, MessageBotIconRegular as MessageBotIconRegularDuotone, MessageBotIconThin as MessageBotIconThinDuotone } from "../static/duotone/m.js";
import { MessageBotIconLight as MessageBotIconLightSharp, MessageBotIconRegular as MessageBotIconRegularSharp, MessageBotIconSolid as MessageBotIconSolidSharp, MessageBotIconThin as MessageBotIconThinSharp } from "../static/sharp/m.js";
import { MessageBotIconLight as MessageBotIconLightSharpDuotone, MessageBotIconRegular as MessageBotIconRegularSharpDuotone, MessageBotIconSolid as MessageBotIconSolidSharpDuotone, MessageBotIconThin as MessageBotIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageBotIconLightClassic,
    "regular": MessageBotIconRegularClassic,
    "solid": MessageBotIconSolidClassic,
    "thin": MessageBotIconThinClassic,
  },
  "duotone": {
    "default": MessageBotIconDefaultDuotone,
    "light": MessageBotIconLightDuotone,
    "regular": MessageBotIconRegularDuotone,
    "thin": MessageBotIconThinDuotone,
  },
  "sharp": {
    "light": MessageBotIconLightSharp,
    "regular": MessageBotIconRegularSharp,
    "solid": MessageBotIconSolidSharp,
    "thin": MessageBotIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageBotIconLightSharpDuotone,
    "regular": MessageBotIconRegularSharpDuotone,
    "solid": MessageBotIconSolidSharpDuotone,
    "thin": MessageBotIconThinSharpDuotone,
  },
};

export const MessageBotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);

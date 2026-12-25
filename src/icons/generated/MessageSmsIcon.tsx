import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageSmsIconLight as MessageSmsIconLightClassic, MessageSmsIconRegular as MessageSmsIconRegularClassic, MessageSmsIconSolid as MessageSmsIconSolidClassic, MessageSmsIconThin as MessageSmsIconThinClassic } from "../static/classic/m.js";
import { MessageSmsIconDefault as MessageSmsIconDefaultDuotone, MessageSmsIconLight as MessageSmsIconLightDuotone, MessageSmsIconRegular as MessageSmsIconRegularDuotone, MessageSmsIconThin as MessageSmsIconThinDuotone } from "../static/duotone/m.js";
import { MessageSmsIconLight as MessageSmsIconLightSharp, MessageSmsIconRegular as MessageSmsIconRegularSharp, MessageSmsIconSolid as MessageSmsIconSolidSharp, MessageSmsIconThin as MessageSmsIconThinSharp } from "../static/sharp/m.js";
import { MessageSmsIconLight as MessageSmsIconLightSharpDuotone, MessageSmsIconRegular as MessageSmsIconRegularSharpDuotone, MessageSmsIconSolid as MessageSmsIconSolidSharpDuotone, MessageSmsIconThin as MessageSmsIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageSmsIconLightClassic,
    "regular": MessageSmsIconRegularClassic,
    "solid": MessageSmsIconSolidClassic,
    "thin": MessageSmsIconThinClassic,
  },
  "duotone": {
    "default": MessageSmsIconDefaultDuotone,
    "light": MessageSmsIconLightDuotone,
    "regular": MessageSmsIconRegularDuotone,
    "thin": MessageSmsIconThinDuotone,
  },
  "sharp": {
    "light": MessageSmsIconLightSharp,
    "regular": MessageSmsIconRegularSharp,
    "solid": MessageSmsIconSolidSharp,
    "thin": MessageSmsIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageSmsIconLightSharpDuotone,
    "regular": MessageSmsIconRegularSharpDuotone,
    "solid": MessageSmsIconSolidSharpDuotone,
    "thin": MessageSmsIconThinSharpDuotone,
  },
};

export const MessageSmsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

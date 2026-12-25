import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageDotIconLight as MessageDotIconLightClassic, MessageDotIconRegular as MessageDotIconRegularClassic, MessageDotIconSolid as MessageDotIconSolidClassic, MessageDotIconThin as MessageDotIconThinClassic } from "../static/classic/m.js";
import { MessageDotIconDefault as MessageDotIconDefaultDuotone, MessageDotIconLight as MessageDotIconLightDuotone, MessageDotIconRegular as MessageDotIconRegularDuotone, MessageDotIconThin as MessageDotIconThinDuotone } from "../static/duotone/m.js";
import { MessageDotIconLight as MessageDotIconLightSharp, MessageDotIconRegular as MessageDotIconRegularSharp, MessageDotIconSolid as MessageDotIconSolidSharp, MessageDotIconThin as MessageDotIconThinSharp } from "../static/sharp/m.js";
import { MessageDotIconLight as MessageDotIconLightSharpDuotone, MessageDotIconRegular as MessageDotIconRegularSharpDuotone, MessageDotIconSolid as MessageDotIconSolidSharpDuotone, MessageDotIconThin as MessageDotIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageDotIconLightClassic,
    "regular": MessageDotIconRegularClassic,
    "solid": MessageDotIconSolidClassic,
    "thin": MessageDotIconThinClassic,
  },
  "duotone": {
    "default": MessageDotIconDefaultDuotone,
    "light": MessageDotIconLightDuotone,
    "regular": MessageDotIconRegularDuotone,
    "thin": MessageDotIconThinDuotone,
  },
  "sharp": {
    "light": MessageDotIconLightSharp,
    "regular": MessageDotIconRegularSharp,
    "solid": MessageDotIconSolidSharp,
    "thin": MessageDotIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageDotIconLightSharpDuotone,
    "regular": MessageDotIconRegularSharpDuotone,
    "solid": MessageDotIconSolidSharpDuotone,
    "thin": MessageDotIconThinSharpDuotone,
  },
};

export const MessageDotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

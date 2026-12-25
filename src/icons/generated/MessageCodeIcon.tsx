import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageCodeIconLight as MessageCodeIconLightClassic, MessageCodeIconRegular as MessageCodeIconRegularClassic, MessageCodeIconSolid as MessageCodeIconSolidClassic, MessageCodeIconThin as MessageCodeIconThinClassic } from "../static/classic/m.js";
import { MessageCodeIconDefault as MessageCodeIconDefaultDuotone, MessageCodeIconLight as MessageCodeIconLightDuotone, MessageCodeIconRegular as MessageCodeIconRegularDuotone, MessageCodeIconThin as MessageCodeIconThinDuotone } from "../static/duotone/m.js";
import { MessageCodeIconLight as MessageCodeIconLightSharp, MessageCodeIconRegular as MessageCodeIconRegularSharp, MessageCodeIconSolid as MessageCodeIconSolidSharp, MessageCodeIconThin as MessageCodeIconThinSharp } from "../static/sharp/m.js";
import { MessageCodeIconLight as MessageCodeIconLightSharpDuotone, MessageCodeIconRegular as MessageCodeIconRegularSharpDuotone, MessageCodeIconSolid as MessageCodeIconSolidSharpDuotone, MessageCodeIconThin as MessageCodeIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageCodeIconLightClassic,
    "regular": MessageCodeIconRegularClassic,
    "solid": MessageCodeIconSolidClassic,
    "thin": MessageCodeIconThinClassic,
  },
  "duotone": {
    "default": MessageCodeIconDefaultDuotone,
    "light": MessageCodeIconLightDuotone,
    "regular": MessageCodeIconRegularDuotone,
    "thin": MessageCodeIconThinDuotone,
  },
  "sharp": {
    "light": MessageCodeIconLightSharp,
    "regular": MessageCodeIconRegularSharp,
    "solid": MessageCodeIconSolidSharp,
    "thin": MessageCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageCodeIconLightSharpDuotone,
    "regular": MessageCodeIconRegularSharpDuotone,
    "solid": MessageCodeIconSolidSharpDuotone,
    "thin": MessageCodeIconThinSharpDuotone,
  },
};

export const MessageCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

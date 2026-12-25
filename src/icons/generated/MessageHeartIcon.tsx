import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageHeartIconLight as MessageHeartIconLightClassic, MessageHeartIconRegular as MessageHeartIconRegularClassic, MessageHeartIconSolid as MessageHeartIconSolidClassic, MessageHeartIconThin as MessageHeartIconThinClassic } from "../static/classic/m.js";
import { MessageHeartIconDefault as MessageHeartIconDefaultDuotone, MessageHeartIconLight as MessageHeartIconLightDuotone, MessageHeartIconRegular as MessageHeartIconRegularDuotone, MessageHeartIconThin as MessageHeartIconThinDuotone } from "../static/duotone/m.js";
import { MessageHeartIconLight as MessageHeartIconLightSharp, MessageHeartIconRegular as MessageHeartIconRegularSharp, MessageHeartIconSolid as MessageHeartIconSolidSharp, MessageHeartIconThin as MessageHeartIconThinSharp } from "../static/sharp/m.js";
import { MessageHeartIconLight as MessageHeartIconLightSharpDuotone, MessageHeartIconRegular as MessageHeartIconRegularSharpDuotone, MessageHeartIconSolid as MessageHeartIconSolidSharpDuotone, MessageHeartIconThin as MessageHeartIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageHeartIconLightClassic,
    "regular": MessageHeartIconRegularClassic,
    "solid": MessageHeartIconSolidClassic,
    "thin": MessageHeartIconThinClassic,
  },
  "duotone": {
    "default": MessageHeartIconDefaultDuotone,
    "light": MessageHeartIconLightDuotone,
    "regular": MessageHeartIconRegularDuotone,
    "thin": MessageHeartIconThinDuotone,
  },
  "sharp": {
    "light": MessageHeartIconLightSharp,
    "regular": MessageHeartIconRegularSharp,
    "solid": MessageHeartIconSolidSharp,
    "thin": MessageHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageHeartIconLightSharpDuotone,
    "regular": MessageHeartIconRegularSharpDuotone,
    "solid": MessageHeartIconSolidSharpDuotone,
    "thin": MessageHeartIconThinSharpDuotone,
  },
};

export const MessageHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageArrowUpRightIconLight as MessageArrowUpRightIconLightClassic, MessageArrowUpRightIconRegular as MessageArrowUpRightIconRegularClassic, MessageArrowUpRightIconSolid as MessageArrowUpRightIconSolidClassic, MessageArrowUpRightIconThin as MessageArrowUpRightIconThinClassic } from "../static/classic/m.js";
import { MessageArrowUpRightIconDefault as MessageArrowUpRightIconDefaultDuotone, MessageArrowUpRightIconLight as MessageArrowUpRightIconLightDuotone, MessageArrowUpRightIconRegular as MessageArrowUpRightIconRegularDuotone, MessageArrowUpRightIconThin as MessageArrowUpRightIconThinDuotone } from "../static/duotone/m.js";
import { MessageArrowUpRightIconLight as MessageArrowUpRightIconLightSharp, MessageArrowUpRightIconRegular as MessageArrowUpRightIconRegularSharp, MessageArrowUpRightIconSolid as MessageArrowUpRightIconSolidSharp, MessageArrowUpRightIconThin as MessageArrowUpRightIconThinSharp } from "../static/sharp/m.js";
import { MessageArrowUpRightIconLight as MessageArrowUpRightIconLightSharpDuotone, MessageArrowUpRightIconRegular as MessageArrowUpRightIconRegularSharpDuotone, MessageArrowUpRightIconSolid as MessageArrowUpRightIconSolidSharpDuotone, MessageArrowUpRightIconThin as MessageArrowUpRightIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageArrowUpRightIconLightClassic,
    "regular": MessageArrowUpRightIconRegularClassic,
    "solid": MessageArrowUpRightIconSolidClassic,
    "thin": MessageArrowUpRightIconThinClassic,
  },
  "duotone": {
    "default": MessageArrowUpRightIconDefaultDuotone,
    "light": MessageArrowUpRightIconLightDuotone,
    "regular": MessageArrowUpRightIconRegularDuotone,
    "thin": MessageArrowUpRightIconThinDuotone,
  },
  "sharp": {
    "light": MessageArrowUpRightIconLightSharp,
    "regular": MessageArrowUpRightIconRegularSharp,
    "solid": MessageArrowUpRightIconSolidSharp,
    "thin": MessageArrowUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageArrowUpRightIconLightSharpDuotone,
    "regular": MessageArrowUpRightIconRegularSharpDuotone,
    "solid": MessageArrowUpRightIconSolidSharpDuotone,
    "thin": MessageArrowUpRightIconThinSharpDuotone,
  },
};

export const MessageArrowUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

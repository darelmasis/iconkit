import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InboxArrowDownIconLight as InboxArrowDownIconLightClassic, InboxArrowDownIconRegular as InboxArrowDownIconRegularClassic, InboxArrowDownIconSolid as InboxArrowDownIconSolidClassic, InboxArrowDownIconThin as InboxArrowDownIconThinClassic } from "../static/classic/i.js";
import { InboxArrowDownIconDefault as InboxArrowDownIconDefaultDuotone, InboxArrowDownIconLight as InboxArrowDownIconLightDuotone, InboxArrowDownIconRegular as InboxArrowDownIconRegularDuotone, InboxArrowDownIconThin as InboxArrowDownIconThinDuotone } from "../static/duotone/i.js";
import { InboxArrowDownIconLight as InboxArrowDownIconLightSharp, InboxArrowDownIconRegular as InboxArrowDownIconRegularSharp, InboxArrowDownIconSolid as InboxArrowDownIconSolidSharp, InboxArrowDownIconThin as InboxArrowDownIconThinSharp } from "../static/sharp/i.js";
import { InboxArrowDownIconLight as InboxArrowDownIconLightSharpDuotone, InboxArrowDownIconRegular as InboxArrowDownIconRegularSharpDuotone, InboxArrowDownIconSolid as InboxArrowDownIconSolidSharpDuotone, InboxArrowDownIconThin as InboxArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InboxArrowDownIconLightClassic,
    "regular": InboxArrowDownIconRegularClassic,
    "solid": InboxArrowDownIconSolidClassic,
    "thin": InboxArrowDownIconThinClassic,
  },
  "duotone": {
    "default": InboxArrowDownIconDefaultDuotone,
    "light": InboxArrowDownIconLightDuotone,
    "regular": InboxArrowDownIconRegularDuotone,
    "thin": InboxArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": InboxArrowDownIconLightSharp,
    "regular": InboxArrowDownIconRegularSharp,
    "solid": InboxArrowDownIconSolidSharp,
    "thin": InboxArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": InboxArrowDownIconLightSharpDuotone,
    "regular": InboxArrowDownIconRegularSharpDuotone,
    "solid": InboxArrowDownIconSolidSharpDuotone,
    "thin": InboxArrowDownIconThinSharpDuotone,
  },
};

export const InboxArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

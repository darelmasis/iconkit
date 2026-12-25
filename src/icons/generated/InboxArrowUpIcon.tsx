import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InboxArrowUpIconLight as InboxArrowUpIconLightClassic, InboxArrowUpIconRegular as InboxArrowUpIconRegularClassic, InboxArrowUpIconSolid as InboxArrowUpIconSolidClassic, InboxArrowUpIconThin as InboxArrowUpIconThinClassic } from "../static/classic/i.js";
import { InboxArrowUpIconDefault as InboxArrowUpIconDefaultDuotone, InboxArrowUpIconLight as InboxArrowUpIconLightDuotone, InboxArrowUpIconRegular as InboxArrowUpIconRegularDuotone, InboxArrowUpIconThin as InboxArrowUpIconThinDuotone } from "../static/duotone/i.js";
import { InboxArrowUpIconLight as InboxArrowUpIconLightSharp, InboxArrowUpIconRegular as InboxArrowUpIconRegularSharp, InboxArrowUpIconSolid as InboxArrowUpIconSolidSharp, InboxArrowUpIconThin as InboxArrowUpIconThinSharp } from "../static/sharp/i.js";
import { InboxArrowUpIconLight as InboxArrowUpIconLightSharpDuotone, InboxArrowUpIconRegular as InboxArrowUpIconRegularSharpDuotone, InboxArrowUpIconSolid as InboxArrowUpIconSolidSharpDuotone, InboxArrowUpIconThin as InboxArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InboxArrowUpIconLightClassic,
    "regular": InboxArrowUpIconRegularClassic,
    "solid": InboxArrowUpIconSolidClassic,
    "thin": InboxArrowUpIconThinClassic,
  },
  "duotone": {
    "default": InboxArrowUpIconDefaultDuotone,
    "light": InboxArrowUpIconLightDuotone,
    "regular": InboxArrowUpIconRegularDuotone,
    "thin": InboxArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": InboxArrowUpIconLightSharp,
    "regular": InboxArrowUpIconRegularSharp,
    "solid": InboxArrowUpIconSolidSharp,
    "thin": InboxArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": InboxArrowUpIconLightSharpDuotone,
    "regular": InboxArrowUpIconRegularSharpDuotone,
    "solid": InboxArrowUpIconSolidSharpDuotone,
    "thin": InboxArrowUpIconThinSharpDuotone,
  },
};

export const InboxArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

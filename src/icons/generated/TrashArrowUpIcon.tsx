import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrashArrowUpIconLight as TrashArrowUpIconLightClassic, TrashArrowUpIconRegular as TrashArrowUpIconRegularClassic, TrashArrowUpIconSolid as TrashArrowUpIconSolidClassic, TrashArrowUpIconThin as TrashArrowUpIconThinClassic } from "../static/classic/t.js";
import { TrashArrowUpIconDefault as TrashArrowUpIconDefaultDuotone, TrashArrowUpIconLight as TrashArrowUpIconLightDuotone, TrashArrowUpIconRegular as TrashArrowUpIconRegularDuotone, TrashArrowUpIconThin as TrashArrowUpIconThinDuotone } from "../static/duotone/t.js";
import { TrashArrowUpIconLight as TrashArrowUpIconLightSharp, TrashArrowUpIconRegular as TrashArrowUpIconRegularSharp, TrashArrowUpIconSolid as TrashArrowUpIconSolidSharp, TrashArrowUpIconThin as TrashArrowUpIconThinSharp } from "../static/sharp/t.js";
import { TrashArrowUpIconLight as TrashArrowUpIconLightSharpDuotone, TrashArrowUpIconRegular as TrashArrowUpIconRegularSharpDuotone, TrashArrowUpIconSolid as TrashArrowUpIconSolidSharpDuotone, TrashArrowUpIconThin as TrashArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrashArrowUpIconLightClassic,
    "regular": TrashArrowUpIconRegularClassic,
    "solid": TrashArrowUpIconSolidClassic,
    "thin": TrashArrowUpIconThinClassic,
  },
  "duotone": {
    "default": TrashArrowUpIconDefaultDuotone,
    "light": TrashArrowUpIconLightDuotone,
    "regular": TrashArrowUpIconRegularDuotone,
    "thin": TrashArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": TrashArrowUpIconLightSharp,
    "regular": TrashArrowUpIconRegularSharp,
    "solid": TrashArrowUpIconSolidSharp,
    "thin": TrashArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrashArrowUpIconLightSharpDuotone,
    "regular": TrashArrowUpIconRegularSharpDuotone,
    "solid": TrashArrowUpIconSolidSharpDuotone,
    "thin": TrashArrowUpIconThinSharpDuotone,
  },
};

export const TrashArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LineColumnsIconLight as LineColumnsIconLightClassic, LineColumnsIconRegular as LineColumnsIconRegularClassic, LineColumnsIconSolid as LineColumnsIconSolidClassic, LineColumnsIconThin as LineColumnsIconThinClassic } from "../static/classic/l.js";
import { LineColumnsIconDefault as LineColumnsIconDefaultDuotone, LineColumnsIconLight as LineColumnsIconLightDuotone, LineColumnsIconRegular as LineColumnsIconRegularDuotone, LineColumnsIconThin as LineColumnsIconThinDuotone } from "../static/duotone/l.js";
import { LineColumnsIconLight as LineColumnsIconLightSharp, LineColumnsIconRegular as LineColumnsIconRegularSharp, LineColumnsIconSolid as LineColumnsIconSolidSharp, LineColumnsIconThin as LineColumnsIconThinSharp } from "../static/sharp/l.js";
import { LineColumnsIconLight as LineColumnsIconLightSharpDuotone, LineColumnsIconRegular as LineColumnsIconRegularSharpDuotone, LineColumnsIconSolid as LineColumnsIconSolidSharpDuotone, LineColumnsIconThin as LineColumnsIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LineColumnsIconLightClassic,
    "regular": LineColumnsIconRegularClassic,
    "solid": LineColumnsIconSolidClassic,
    "thin": LineColumnsIconThinClassic,
  },
  "duotone": {
    "default": LineColumnsIconDefaultDuotone,
    "light": LineColumnsIconLightDuotone,
    "regular": LineColumnsIconRegularDuotone,
    "thin": LineColumnsIconThinDuotone,
  },
  "sharp": {
    "light": LineColumnsIconLightSharp,
    "regular": LineColumnsIconRegularSharp,
    "solid": LineColumnsIconSolidSharp,
    "thin": LineColumnsIconThinSharp,
  },
  "sharp-duotone": {
    "light": LineColumnsIconLightSharpDuotone,
    "regular": LineColumnsIconRegularSharpDuotone,
    "solid": LineColumnsIconSolidSharpDuotone,
    "thin": LineColumnsIconThinSharpDuotone,
  },
};

export const LineColumnsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

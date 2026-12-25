import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MemoIconLight as MemoIconLightClassic, MemoIconRegular as MemoIconRegularClassic, MemoIconSolid as MemoIconSolidClassic, MemoIconThin as MemoIconThinClassic } from "../static/classic/m.js";
import { MemoIconDefault as MemoIconDefaultDuotone, MemoIconLight as MemoIconLightDuotone, MemoIconRegular as MemoIconRegularDuotone, MemoIconThin as MemoIconThinDuotone } from "../static/duotone/m.js";
import { MemoIconLight as MemoIconLightSharp, MemoIconRegular as MemoIconRegularSharp, MemoIconSolid as MemoIconSolidSharp, MemoIconThin as MemoIconThinSharp } from "../static/sharp/m.js";
import { MemoIconLight as MemoIconLightSharpDuotone, MemoIconRegular as MemoIconRegularSharpDuotone, MemoIconSolid as MemoIconSolidSharpDuotone, MemoIconThin as MemoIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MemoIconLightClassic,
    "regular": MemoIconRegularClassic,
    "solid": MemoIconSolidClassic,
    "thin": MemoIconThinClassic,
  },
  "duotone": {
    "default": MemoIconDefaultDuotone,
    "light": MemoIconLightDuotone,
    "regular": MemoIconRegularDuotone,
    "thin": MemoIconThinDuotone,
  },
  "sharp": {
    "light": MemoIconLightSharp,
    "regular": MemoIconRegularSharp,
    "solid": MemoIconSolidSharp,
    "thin": MemoIconThinSharp,
  },
  "sharp-duotone": {
    "light": MemoIconLightSharpDuotone,
    "regular": MemoIconRegularSharpDuotone,
    "solid": MemoIconSolidSharpDuotone,
    "thin": MemoIconThinSharpDuotone,
  },
};

export const MemoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

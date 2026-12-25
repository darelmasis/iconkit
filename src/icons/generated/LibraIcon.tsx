import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LibraIconLight as LibraIconLightClassic, LibraIconRegular as LibraIconRegularClassic, LibraIconSolid as LibraIconSolidClassic, LibraIconThin as LibraIconThinClassic } from "../static/classic/l.js";
import { LibraIconLight as LibraIconLightDuotone, LibraIconRegular as LibraIconRegularDuotone, LibraIconThin as LibraIconThinDuotone } from "../static/duotone/l.js";
import { LibraIconLight as LibraIconLightSharp, LibraIconRegular as LibraIconRegularSharp, LibraIconSolid as LibraIconSolidSharp, LibraIconThin as LibraIconThinSharp } from "../static/sharp/l.js";
import { LibraIconLight as LibraIconLightSharpDuotone, LibraIconRegular as LibraIconRegularSharpDuotone, LibraIconThin as LibraIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LibraIconLightClassic,
    "regular": LibraIconRegularClassic,
    "solid": LibraIconSolidClassic,
    "thin": LibraIconThinClassic,
  },
  "duotone": {
    "light": LibraIconLightDuotone,
    "regular": LibraIconRegularDuotone,
    "thin": LibraIconThinDuotone,
  },
  "sharp": {
    "light": LibraIconLightSharp,
    "regular": LibraIconRegularSharp,
    "solid": LibraIconSolidSharp,
    "thin": LibraIconThinSharp,
  },
  "sharp-duotone": {
    "light": LibraIconLightSharpDuotone,
    "regular": LibraIconRegularSharpDuotone,
    "thin": LibraIconThinSharpDuotone,
  },
};

export const LibraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

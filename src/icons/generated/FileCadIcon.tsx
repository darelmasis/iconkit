import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCadIconLight as FileCadIconLightClassic, FileCadIconRegular as FileCadIconRegularClassic, FileCadIconSolid as FileCadIconSolidClassic, FileCadIconThin as FileCadIconThinClassic } from "../static/classic/f.js";
import { FileCadIconDefault as FileCadIconDefaultDuotone, FileCadIconLight as FileCadIconLightDuotone, FileCadIconRegular as FileCadIconRegularDuotone, FileCadIconThin as FileCadIconThinDuotone } from "../static/duotone/f.js";
import { FileCadIconLight as FileCadIconLightSharp, FileCadIconRegular as FileCadIconRegularSharp, FileCadIconSolid as FileCadIconSolidSharp, FileCadIconThin as FileCadIconThinSharp } from "../static/sharp/f.js";
import { FileCadIconLight as FileCadIconLightSharpDuotone, FileCadIconRegular as FileCadIconRegularSharpDuotone, FileCadIconSolid as FileCadIconSolidSharpDuotone, FileCadIconThin as FileCadIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCadIconLightClassic,
    "regular": FileCadIconRegularClassic,
    "solid": FileCadIconSolidClassic,
    "thin": FileCadIconThinClassic,
  },
  "duotone": {
    "default": FileCadIconDefaultDuotone,
    "light": FileCadIconLightDuotone,
    "regular": FileCadIconRegularDuotone,
    "thin": FileCadIconThinDuotone,
  },
  "sharp": {
    "light": FileCadIconLightSharp,
    "regular": FileCadIconRegularSharp,
    "solid": FileCadIconSolidSharp,
    "thin": FileCadIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCadIconLightSharpDuotone,
    "regular": FileCadIconRegularSharpDuotone,
    "solid": FileCadIconSolidSharpDuotone,
    "thin": FileCadIconThinSharpDuotone,
  },
};

export const FileCadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

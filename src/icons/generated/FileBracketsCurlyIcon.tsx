import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileBracketsCurlyIconLight as FileBracketsCurlyIconLightClassic, FileBracketsCurlyIconRegular as FileBracketsCurlyIconRegularClassic, FileBracketsCurlyIconSolid as FileBracketsCurlyIconSolidClassic, FileBracketsCurlyIconThin as FileBracketsCurlyIconThinClassic } from "../static/classic/f.js";
import { FileBracketsCurlyIconDefault as FileBracketsCurlyIconDefaultDuotone, FileBracketsCurlyIconLight as FileBracketsCurlyIconLightDuotone, FileBracketsCurlyIconRegular as FileBracketsCurlyIconRegularDuotone, FileBracketsCurlyIconThin as FileBracketsCurlyIconThinDuotone } from "../static/duotone/f.js";
import { FileBracketsCurlyIconLight as FileBracketsCurlyIconLightSharp, FileBracketsCurlyIconRegular as FileBracketsCurlyIconRegularSharp, FileBracketsCurlyIconSolid as FileBracketsCurlyIconSolidSharp, FileBracketsCurlyIconThin as FileBracketsCurlyIconThinSharp } from "../static/sharp/f.js";
import { FileBracketsCurlyIconLight as FileBracketsCurlyIconLightSharpDuotone, FileBracketsCurlyIconRegular as FileBracketsCurlyIconRegularSharpDuotone, FileBracketsCurlyIconSolid as FileBracketsCurlyIconSolidSharpDuotone, FileBracketsCurlyIconThin as FileBracketsCurlyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileBracketsCurlyIconLightClassic,
    "regular": FileBracketsCurlyIconRegularClassic,
    "solid": FileBracketsCurlyIconSolidClassic,
    "thin": FileBracketsCurlyIconThinClassic,
  },
  "duotone": {
    "default": FileBracketsCurlyIconDefaultDuotone,
    "light": FileBracketsCurlyIconLightDuotone,
    "regular": FileBracketsCurlyIconRegularDuotone,
    "thin": FileBracketsCurlyIconThinDuotone,
  },
  "sharp": {
    "light": FileBracketsCurlyIconLightSharp,
    "regular": FileBracketsCurlyIconRegularSharp,
    "solid": FileBracketsCurlyIconSolidSharp,
    "thin": FileBracketsCurlyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileBracketsCurlyIconLightSharpDuotone,
    "regular": FileBracketsCurlyIconRegularSharpDuotone,
    "solid": FileBracketsCurlyIconSolidSharpDuotone,
    "thin": FileBracketsCurlyIconThinSharpDuotone,
  },
};

export const FileBracketsCurlyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

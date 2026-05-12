import { ArrowLeftRight } from "lucide-react";
import ReactSelect from "react-select";
import { selectStyles } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { useMemo } from "react";
import { setSource, setTarget, swap } from "../redux/slices/translate-slice";

const LanguageSelector = () => {
  const dispatch = useDispatch();

  const { isLoading, error, languages } = useSelector(
    (store) => store.languageReducer,
  );
  const { sourceLang, targetLang } = useSelector(
    (store) => store.translateReducer,
  );

  const formatted = useMemo(
    () =>
      languages
        .map((item) => ({ label: item.name, value: item.language }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [languages],
  );

  const detect = { label: "Dili algıla", value: undefined };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-col lg:flex-row">
        {/* Kaynak Dil */}
        <div className="flex-1 w-full">
          <label className="text-sm text-zinc-300 mb-2 block">Kaynak Dil</label>
          <ReactSelect
            isLoading={isLoading}
            isDisabled={isLoading}
            options={[detect, ...formatted]}
            className="text-black"
            styles={selectStyles}
            value={sourceLang}
            onChange={(selected) => {
              if (selected.value === targetLang.value) {
                if (!sourceLang.value) return;

                return dispatch(swap());
              }

              dispatch(setSource(selected));
            }}
          />
        </div>

        {/* Değiştirme Butonu */}
        <div className="flex justify-center items-center">
          <button
            disabled={!sourceLang.value}
            onClick={() => dispatch(swap())}
            className="size-10 lg:size-12 bg-zinc-700 rounded-full flex justify-center items-center disabled:opacity-50"
          >
            <ArrowLeftRight className="size-4 lg:size-5 max-lg:rotate-90" />
          </button>
        </div>

        {/* Hedef Dil */}
        <div className="flex-1 w-full">
          <label className="text-sm text-zinc-300 mb-2 block">Hedef Dil</label>
          <ReactSelect
            isLoading={isLoading}
            isDisabled={isLoading}
            options={formatted}
            className="text-black"
            styles={selectStyles}
            value={targetLang}
            onChange={(selected) => {
              if (selected.value === sourceLang.value) {
                return dispatch(swap());
              }
              dispatch(setTarget(selected));
            }}
          />
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs text-zinc-500">
          {languages.length} dil destekleniyor
        </p>
      </div>
    </div>
  );
};

export default LanguageSelector;
